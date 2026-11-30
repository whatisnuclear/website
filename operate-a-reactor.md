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
      <strong>10,000 Watts</strong> and hold it steady there.
    </p>

    <div class="alert alert-danger" id="trip-alert" role="alert" hidden>
      <strong>SCRAM!</strong> Power passed 1 MW, so the safety system dropped
      every control rod in. Pull them back out to start up again, a bit more
      gently this time.
    </div>
    <div class="alert alert-warning" id="lost-alert" role="alert" hidden>
      Lost the connection to the simulator.
      <a href="" class="alert-link">Reload</a> to start a new reactor.
    </div>

    <div class="position-relative mb-3" style="height: 22rem">
      <canvas id="power-chart" aria-label="Reactor power over time" role="img"></canvas>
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
      max="60"
      step="1"
      value="0"
    >
    <div class="d-flex flex-wrap gap-2 align-items-center mb-4">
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

Reactivity is limited to 60 cents, well below one dollar (_prompt critical_),
where the chain reaction no longer waits on delayed neutrons at all and the power
runs away in fractions of a second.

The solver is [keepinpace](https://github.com/partofthething/keepinpace), with
delayed neutron data from [ARMI](https://github.com/partofthething/armi). For
real kinetics work, including feedback, check out
[PyRK](https://pyrk.github.io/). You can read more about reactor kinetics
[here](https://www.nuclear-power.com/nuclear-power/reactor-physics/reactor-dynamics/reactor-kinetics/).

</div>
</div>
