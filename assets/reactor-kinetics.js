// Live point-kinetics simulator for operate-a-reactor.md.
//
// The physics runs on a server (the keepinpace project): it computes the next
// ten seconds of reactor power for the current rod position. Everything here
// runs on one simulation clock, in seconds since the server's first reply:
// moving the rods at time t asks for a new trajectory starting exactly at t,
// and that replaces whatever prediction we had from t on. The chart scrolls
// smoothly through the trajectory like a strip-chart recorder: solid is what
// happened, dashed is what will happen if you leave the rods alone.
//
// For local work on the site, run `keepinpace-serve --origin http://localhost:4000`
// and open the page with ?server=ws://localhost:8081/ws/kinetics
(() => {
  const PAST = 30; // seconds of history on screen
  const FUTURE = 10; // seconds of prediction on screen
  const PREFETCH = 4; // ask for more prediction when this little is left
  const SEND_INTERVAL = 100; // ms between messages while dragging the slider

  const $ = (id) => document.getElementById(id);
  const slider = $("rho-input");
  const rhoText = $("rho-value");
  const powerText = $("power-value");
  const periodText = $("period-value");
  const logSwitch = $("log-scale");
  const goalInput = $("goal-input");
  const goalText = $("goal-text");
  const scramSwitch = $("scram-switch");
  const scramCutoffText = $("scram-cutoff-text");
  // Every new reactor starts with the scram armed, whatever the browser restored.
  scramSwitch.checked = true;
  const tripReason = $("trip-reason");
  const tripAlert = $("trip-alert");
  const lostAlert = $("lost-alert");

  let points = []; // {x: seconds, y: watts}, sorted, past and future
  let clockStart = null; // performance.now() at simulation time zero
  let frozenMs = 0; // wall-clock time the simulation has spent frozen
  let frozenAt = null; // performance.now() when the current freeze began, or null
  let frozenSnapshot = 0; // simulation time at the moment the freeze began
  let paused = false;
  let waitingForMore = false;
  // {t, rho, armed, cutoff, immediate}: a predicted scram, shown once the clock gets there
  let trip = null;
  let goal = Number(goalInput.value); // watts; the page asks you to hold the reactor here

  // ---- Clock: frozen while the tab is hidden (so nothing runs ahead unseen)
  // or the user has paused. Call syncFreeze whenever either might have changed.
  const syncFreeze = () => {
    const frozen = clockStart !== null && (paused || document.hidden);
    if (frozen && frozenAt === null) {
      frozenAt = performance.now();
      frozenSnapshot = (frozenAt - clockStart - frozenMs) / 1000;
    } else if (!frozen && frozenAt !== null) {
      frozenMs += performance.now() - frozenAt;
      frozenAt = null;
    }
  };
  const now = () => {
    if (clockStart === null) return 0;
    if (frozenAt !== null) return frozenSnapshot;
    return (performance.now() - clockStart - frozenMs) / 1000;
  };
  document.addEventListener("visibilitychange", syncFreeze);

  // ---- Pause button: freeze the simulation clock and disable the controls
  // that change the reactor, so nothing moves but the chart's frozen frame.
  const pauseButton = $("pause-button");
  const pauseIcon = $("pause-icon");
  const pauseLabel = $("pause-label");
  const pausedBadge = $("paused-badge");
  const reactorControls = [
    slider,
    scramSwitch,
    goalInput,
    ...document.querySelectorAll("[data-rho]"),
  ];
  const setPaused = (p) => {
    paused = p;
    syncFreeze();
    reactorControls.forEach((control) => (control.disabled = p));
    pauseButton.setAttribute("aria-pressed", String(paused));
    pauseButton.title = paused
      ? "Resume the simulation"
      : "Freeze the simulation";
    pauseIcon.className = paused ? "fa-solid fa-play" : "fa-solid fa-pause";
    pauseLabel.textContent = paused ? "Resume" : "Pause";
    pausedBadge.hidden = !paused;
  };
  pauseButton.addEventListener("click", () => setPaused(!paused));

  // ---- Server connection
  const serverUrl =
    new URLSearchParams(location.search).get("server") ||
    `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/kinetics`;
  const socket = new WebSocket(serverUrl);
  const send = (message) => {
    if (socket.readyState === WebSocket.OPEN)
      socket.send(JSON.stringify(message));
  };

  socket.addEventListener("message", (event) => {
    const reply = JSON.parse(event.data);
    // After a reset, replies to anything sent before it are for the old reactor.
    if (resetting) {
      if (!reply.reset) return;
      resetting = false;
    }
    if (clockStart === null) {
      clockStart = performance.now();
      syncFreeze(); // connected while the tab was hidden
      pauseButton.disabled = resetButton.disabled = false;
      send({ trip: scramCutoff(), t: 0 });
    }
    // Replace everything from the reply's start on.
    let keep = points.length;
    while (keep > 0 && points[keep - 1].x >= reply.from) keep--;
    points.length = keep;
    reply.t.forEach((x, i) => points.push({ x, y: reply.power[i] }));
    waitingForMore = false;
    // A new prediction from before a pending scram replaces it.
    if (trip && reply.from <= trip.t) trip = null;
    if (reply.trip !== null)
      trip = {
        t: reply.trip,
        rho: reply.rho,
        armed: scramSwitch.checked,
        cutoff: scramCutoff(),
        // Power was already over the cutoff when this prediction began: a
        // lower target, or the scram switched back on.
        immediate: reply.trip === reply.from,
      };
  });

  const scramIfDue = (t) => {
    if (!trip || t < trip.t) return;
    slider.value = Math.round(trip.rho * 100);
    showRho();
    // With the scram off, the server still stops the reactor long before the
    // numbers overflow.
    const cutoff = `${formatWatts(trip.cutoff)} (115% of the target power)`;
    tripReason.textContent = !trip.armed
      ? "Power passed 10¹⁰⁰ W, far more than every star in the universe put together, so the simulator dropped the rods for you. Realistically, the fuel would have vaporized many nanoseconds ago and dispersed, halting well before reaching this level."
      : trip.immediate
        ? `Power was already above ${cutoff}, so the safety system dropped every control rod in. Pull them back out to start up again.`
        : `Power passed ${cutoff}, so the safety system dropped every control rod in. Pull them back out to start up again, a bit more gently this time.`;
    tripAlert.hidden = false;
    trip = null;
  };
  socket.addEventListener("close", () => {
    lostAlert.hidden = false;
  });

  // ---- Controls
  const showRho = () => {
    const cents = Number(slider.value);
    rhoText.textContent = `${cents > 0 ? "+" : cents < 0 ? "−" : ""}${Math.abs(cents)}¢`;
  };

  // Send at most every SEND_INTERVAL while dragging, and always the final value.
  let lastSent = 0;
  let trailing = null;
  const sendRho = () => {
    clearTimeout(trailing);
    trailing = null;
    lastSent = performance.now();
    send({ rho: Number(slider.value) / 100, t: now() });
  };
  slider.addEventListener("input", () => {
    showRho();
    tripAlert.hidden = true;
    const wait = SEND_INTERVAL - (performance.now() - lastSent);
    if (wait <= 0) sendRho();
    else if (trailing === null) trailing = setTimeout(sendRho, wait);
  });
  document.querySelectorAll("[data-rho]").forEach((button) =>
    button.addEventListener("click", () => {
      slider.value = button.dataset.rho;
      slider.dispatchEvent(new Event("input"));
    }),
  );
  logSwitch.addEventListener("change", () => {
    chart.options.scales.y.type = logSwitch.checked ? "logarithmic" : "linear";
  });
  // The protection system trips at 115% of the target power.
  const scramCutoff = () => Math.round(1.15 * goal);
  const showGoal = () => {
    goal = Number(goalInput.value);
    goalText.textContent = goalInput.selectedOptions[0].textContent;
    scramCutoffText.textContent = formatWatts(scramCutoff());
  };
  goalInput.addEventListener("change", () => {
    showGoal();
    send({ trip: scramCutoff(), t: now() });
  });
  scramSwitch.addEventListener("change", () => {
    tripAlert.hidden = true;
    send({ scram: scramSwitch.checked, t: now() });
  });

  // ---- Reset: a fresh reactor at time zero, every control back to its default.
  const resetButton = $("reset-button");
  let resetting = false; // waiting for the server's reply to a reset
  resetButton.addEventListener("click", () => {
    if (socket.readyState !== WebSocket.OPEN) {
      location.reload(); // the server is gone: a new connection is a new reactor
      return;
    }
    clearTimeout(trailing);
    trailing = null;
    points = [];
    trip = null;
    waitingForMore = false;
    clockStart = null;
    frozenMs = 0;
    frozenAt = null;
    setPaused(false);
    pauseButton.disabled = resetButton.disabled = true; // until the reply
    slider.value = slider.defaultValue;
    showRho();
    scramSwitch.checked = true;
    goalInput.value = [...goalInput.options].find(
      (o) => o.defaultSelected,
    ).value;
    showGoal();
    logSwitch.checked = logSwitch.defaultChecked;
    logSwitch.dispatchEvent(new Event("change"));
    tripAlert.hidden = true;
    resetting = true;
    send({ reset: true });
  });

  // ---- Readouts
  const powerAt = (t) => {
    const i = points.findIndex((p) => p.x >= t);
    if (i <= 0) return i === 0 ? points[0].y : null;
    const a = points[i - 1];
    const b = points[i];
    return a.y + ((b.y - a.y) * (t - a.x)) / (b.x - a.x);
  };

  // Beyond the SI prefixes, powers of ten: 10⁸¹ W.
  const superscript = (n) =>
    String(n).replace(
      /[-0-9]/g,
      (c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹"["-0123456789".indexOf(c)],
    );
  const formatWatts = (watts) => {
    if (watts >= 1e21) {
      const exponent = Math.floor(Math.log10(watts));
      const mantissa = watts / 10 ** exponent;
      const power = `10${superscript(exponent)} W`;
      return mantissa.toFixed(1) === "1.0"
        ? power
        : `${mantissa.toFixed(1)} × ${power}`;
    }
    const prefixes = ["", "k", "M", "G", "T", "P", "E"];
    let i = 0;
    while (watts >= 1000 && i < prefixes.length - 1) {
      watts /= 1000;
      i++;
    }
    if (watts < 1 && watts > 0) return `${watts.toPrecision(2)} W`;
    return `${watts.toPrecision(3)} ${prefixes[i]}W`;
  };

  // Reactor period: the time for power to grow by a factor of e, from the last second.
  const formatPeriod = (t) => {
    const p0 = powerAt(t - 1);
    const p1 = powerAt(t);
    if (!p0 || !p1) return "—";
    const period = 1 / Math.log(p1 / p0);
    if (!Number.isFinite(period) || Math.abs(period) > 3000)
      return "∞ (steady)";
    return `${period > 0 ? "+" : "−"}${Math.abs(period).toFixed(0)} s`;
  };

  // ---- Chart
  const css = (name) =>
    getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const clock = (seconds) => {
    if (seconds < 0) return "";
    const s = Math.round(seconds);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  };

  // A vertical "now" line and a horizontal line at the goal power.
  const guides = {
    id: "guides",
    afterDatasetsDraw(chart) {
      const { ctx, chartArea: area, scales } = chart;
      ctx.save();
      ctx.strokeStyle = css("--bs-secondary-color");
      ctx.fillStyle = css("--bs-secondary-color");
      ctx.font = "12px sans-serif";
      ctx.lineWidth = 1;

      const x = scales.x.getPixelForValue(chart.$now);
      ctx.beginPath();
      ctx.moveTo(x, area.top);
      ctx.lineTo(x, area.bottom);
      ctx.stroke();
      ctx.fillText("now", x + 4, area.top + 12);

      const y = scales.y.getPixelForValue(goal);
      if (y > area.top && y < area.bottom) {
        ctx.setLineDash([2, 4]);
        ctx.strokeStyle = css("--bs-success");
        ctx.fillStyle = css("--bs-success");
        ctx.beginPath();
        ctx.moveTo(area.left, y);
        ctx.lineTo(area.right, y);
        ctx.stroke();
        ctx.fillText(`goal: ${goalText.textContent}`, area.left + 4, y - 4);
      }
      ctx.restore();
    },
  };

  const chart = new Chart($("power-chart"), {
    type: "line",
    data: {
      datasets: [
        { label: "Power", data: [], borderWidth: 2.5 },
        {
          label: "Predicted, if you leave the rods",
          data: [],
          borderWidth: 1.5,
          borderDash: [6, 4],
        },
      ],
    },
    options: {
      animation: false,
      parsing: false,
      normalized: true,
      maintainAspectRatio: false,
      events: [],
      elements: { line: { tension: 0 }, point: { radius: 0 } },
      scales: {
        x: {
          type: "linear",
          ticks: { stepSize: 5, callback: clock, maxRotation: 0 },
          title: { display: true, text: "Time (min:s)" },
        },
        y: {
          type: "logarithmic",
          title: { display: true, text: "Reactor power (W)" },
          ticks: {
            callback: (value) =>
              Number.isInteger(Math.log10(value)) || !logSwitch.checked
                ? formatWatts(value)
                : "",
          },
        },
      },
      plugins: { legend: { labels: { boxHeight: 1 } } },
    },
    plugins: [guides],
  });

  // Follow the site's light/dark theme.
  const applyTheme = () => {
    const text = css("--bs-body-color");
    const grid = css("--bs-border-color");
    Chart.defaults.color = text;
    for (const axis of Object.values(chart.options.scales)) {
      axis.grid = { color: grid };
      axis.ticks.color = text;
      axis.title.color = text;
    }
    chart.options.plugins.legend.labels.color = text;
    const [power, predicted] = chart.data.datasets;
    power.borderColor = power.backgroundColor = css("--bs-danger");
    predicted.borderColor = predicted.backgroundColor = css(
      "--bs-secondary-color",
    );
  };
  applyTheme();
  new MutationObserver(applyTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-bs-theme"],
  });

  // Keep the y axis steady: whole decades on a log scale, so it only moves
  // when power crosses one.
  const steadyLogRange = (visible) => {
    const ys = visible.map((p) => p.y).filter((y) => y > 0);
    if (!ys.length) return {};
    let lo = Math.floor(Math.log10(Math.min(...ys)));
    let hi = Math.ceil(Math.log10(Math.max(...ys)));
    if (hi - lo < 2) {
      lo -= 1;
      hi = lo + 2;
    }
    return { min: 10 ** lo, max: 10 ** hi };
  };

  const draw = () => {
    const t = now();
    // Forget what has scrolled off the left.
    const first = points.findIndex((p) => p.x >= t - PAST - 1);
    if (first > 1) points.splice(0, first - 1);

    if (points.length) {
      const here = { x: t, y: powerAt(t) ?? points.at(-1).y };
      const split = points.findIndex((p) => p.x > t);
      const past = split === -1 ? points : points.slice(0, split);
      const future = split === -1 ? [] : points.slice(split);
      chart.data.datasets[0].data = [...past, here];
      chart.data.datasets[1].data = [here, ...future];

      const y = chart.options.scales.y;
      Object.assign(y, { min: undefined, max: undefined });
      if (logSwitch.checked)
        Object.assign(y, steadyLogRange([...past, here, ...future]));

      scramIfDue(t);
      powerText.textContent = formatWatts(here.y);
      periodText.textContent = formatPeriod(t);

      if (
        frozenAt === null &&
        !waitingForMore &&
        points.at(-1).x - t < PREFETCH
      ) {
        waitingForMore = true;
        send({ more: true });
      }
    }
    chart.$now = t;
    chart.options.scales.x.min = t - PAST;
    chart.options.scales.x.max = t + FUTURE;
    chart.update("none");
    requestAnimationFrame(draw);
  };

  showRho();
  showGoal();
  requestAnimationFrame(draw);
})();
