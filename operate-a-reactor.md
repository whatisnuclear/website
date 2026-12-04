---
layout: default
title: Operate a nuclear reactor
subtitle: Live point kinetics, running as you watch
description: >
  Move the control rods of a simulated nuclear reactor and watch the power
  respond in real time, prompt jump, delayed neutrons and all.
author: nick
byline: true
date: 2019-12-27
last_modified_at: 2026-11-30
---

<script
  src="https://cdn.jsdelivr.net/npm/chart.js@4.5.1/dist/chart.umd.min.js"
  integrity="sha384-jb8JQMbMoBUzgWatfe6COACi2ljcDdZQ2OxczGA3bGNeWe+6DChMTBJemed7ZnvJ"
  crossorigin="anonymous"
></script>
<script src="{{ '/assets/reactor-kinetics.js' | relative_url }}?{{ site.time | date: '%s' }}" defer></script>

<div class="row">
  <div class="col-lg-9">
    <p>
      Here, you can move the control rods in a simulated nuclear reactor and
      see how the power changes. Behind the scenes, a server is solving the real
      point kinetics equations as you go. Try to bring the reactor up to
      <strong id="goal-text">10 kW</strong> and hold it steady there. The Pause
      button freezes the clock and the rod controls, so you can study the numbers
      without the reactor running on without you, and Reset starts over with a
      fresh reactor.
    </p>

    <div class="position-relative mb-3" style="height: 22rem">
      <canvas id="power-chart" aria-label="Reactor power over time" role="img"></canvas>
      <div id="paused-badge" class="position-absolute top-0 end-0 me-2 mt-2" hidden>
        <span class="badge rounded-pill bg-secondary"><i class="fa-solid fa-pause me-1"></i>Paused</span>
      </div>
      <!-- Alerts float over the top of the chart, so showing one moves nothing. -->
      <div class="position-absolute top-0 start-0 end-0 px-5 pt-4">
        <div class="alert alert-danger shadow py-2" id="trip-alert" role="alert" hidden>
          <strong>SCRAM!</strong> <span id="trip-reason">Power passed 115% of the target power, so the
          safety system dropped every control rod in. Pull them back out to start up
          again, a bit more gently this time.</span>
        </div>
        <div class="alert alert-warning shadow py-2" id="lost-alert" role="alert" hidden>
          Lost the connection to the simulator.
          <a href="" class="alert-link">Reload</a> to start a new reactor.
        </div>
      </div>
    </div>

    <div class="row g-3 align-items-center mb-2">
      <div class="col-sm-4">
        <div class="small text-body-secondary">Power</div>
        <div class="fs-4 font-monospace" id="power-value">&mdash;</div>
      </div>
      <div class="col-sm-4">
        <div class="small text-body-secondary">Period</div>
        <div class="fs-4 font-monospace" id="period-value">&mdash;</div>
      </div>
      <div class="col-sm-4">
        <div class="small text-body-secondary">Reactivity</div>
        <div class="fs-4 font-monospace" id="rho-value">0&cent;</div>
      </div>
    </div>

    <label for="rho-input" class="form-label">Control rods: in (left) &harr; out (right)</label>
    <input
      type="range"
      class="form-range"
      id="rho-input"
      min="-400"
      max="200"
      step="1"
      value="0"
    >
    <div class="d-flex flex-wrap gap-2 align-items-center mb-4">
      <button type="button" class="btn btn-sm btn-outline-secondary" id="pause-button" aria-pressed="false" title="Freeze the simulation" disabled>
        <i class="fa-solid fa-pause" id="pause-icon"></i> <span id="pause-label">Pause</span>
      </button>
      <button type="button" class="btn btn-sm btn-outline-secondary" id="reset-button" title="Start over with a fresh reactor and the default settings" disabled>
        <i class="fa-solid fa-rotate-left"></i> Reset
      </button>
      <button type="button" class="btn btn-sm btn-danger" data-rho="-400">
        <i class="fa-solid fa-power-off"></i> Rods in (scram)
      </button>
      <button type="button" class="btn btn-sm btn-outline-secondary" data-rho="0">
        Critical (0&cent;)
      </button>
      <div class="form-check form-switch ms-auto">
        <input class="form-check-input" type="checkbox" role="switch" id="log-scale" checked>
        <label class="form-check-label" for="log-scale">Log scale</label>
      </div>
    </div>

    <div class="d-flex flex-wrap gap-3 align-items-center mb-4">
      <div class="d-flex align-items-center gap-2">
        <label for="goal-input" class="form-label mb-0">Target power</label>
        <select class="form-select form-select-sm w-auto" id="goal-input" autocomplete="off">
          <option value="100">100 W</option>
          <option value="1000">1 kW</option>
          <option value="10000" selected>10 kW</option>
          <option value="100000">100 kW</option>
          <option value="1000000">1 MW</option>
          <option value="10000000">10 MW</option>
          <option value="100000000">100 MW</option>
          <option value="1000000000">1 GW</option>
        </select>
      </div>
      <div class="form-check form-switch">
        <input class="form-check-input" type="checkbox" role="switch" id="scram-switch" checked>
        <label class="form-check-label" for="scram-switch">Automatic scram at <span id="scram-cutoff-text">11.5 kW</span> (115% of target)</label>
      </div>
    </div>

  </div>
</div>

<div class="row" markdown="1">
<div class="col-lg-9" markdown="1">

## What is going on?

Nuclear chain reactions are dynamic systems where one fissioning nucleus
releases a number of neutrons that go on to fission other nuclei. If more
neutrons are released than are consumed, the power increases and the reactor is
called _supercritical_. If fewer neutrons are being generated, the reactor is
_subcritical_ and the power is decreasing.

A measure of this characteristic is called _reactivity_, which has special units
called "dollars" or "cents". These units are unrelated to the financial terms and
were invented in the Manhattan Project, when code-names and strange things were
somewhat valued.

When nuclear fuel atoms split, they release most of their neutrons right away.
These are called prompt neutrons. But around half a percent of the neutrons are
emitted by the delayed decay of some neutron-rich fission products. These are
called delayed neutrons. While prompt neutrons can cause generations of the
chain reaction to tick by very rapidly (microseconds), the delayed neutrons are
released on the order of seconds and minutes. These delayed neutrons allow
nuclear chain reactions to be controlled easily.

When you change the reactivity, you'll see a sudden step in power proportional
to the size of the change. This is the _prompt jump_ (or drop), the fast effect
of the prompt neutrons. After that you'll see the slower dynamics of the delayed
neutrons kicking in. Once those settle, power grows or shrinks exponentially. The
**period** above is how long it takes to change by a factor of
_e_ (about 2.7); operators watch it closely during startups.

The dashed line shows where the power is headed if you leave the rods where they
are. It's recomputed every time you move them.

## About the simulation

This solves the point kinetics equations with six groups of delayed neutron
precursors. It is a very simple model: there's no thermal feedback, which every
high-power reactor has and which makes real reactors much more forgiving. Still,
it gives you a feel for what it's like to operate a fission chain reaction.

Below one dollar, the power can only grow as fast as the delayed neutrons show
up, so you have seconds to react. At one dollar the reactor is _prompt critical_:
the chain reaction no longer waits on delayed neutrons at all, and the power
multiplies by _e_ every fraction of a millisecond. Push the rods past a dollar
(the slider goes to two) and see how long you'd have to react. Staying well below
prompt critical is the first rule of reactor control.

Like a real reactor's protection system, the simulator drops every rod in (a
_scram_) if power passes 115% of the current target power. To experiment above
that — say, to see where the reactor goes without the protection system —
switch the scram off. Without it, and without thermal feedback, nothing but you
stops the power from climbing.

The solver is [keepinpace](https://github.com/partofthething/keepinpace), with
delayed neutron data from [ARMI](https://github.com/partofthething/armi). For
real kinetics work, including feedback, check out
[PyRK](https://pyrk.github.io/). You can read more about reactor kinetics
[here](https://www.nuclear-power.com/nuclear-power/reactor-physics/reactor-dynamics/reactor-kinetics/).

</div>
</div>
