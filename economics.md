---
layout: default
title: Economics of nuclear power
description: >
  Why are nuclear reactors expensive? Complexities due to radiation hazards are
  the crux. Learn what it is about nuclear reactors that causes them to generally
  cost a lot, and what can be done to reduce the cost
author: nick
image: /img/us-nuclear-regulatory-institutions.jpg
categories:
  - deep dive
date: 2020-01-26
last_modified_at: 2023-11-28
byline: true
---

<div class="row">
<div class="col-md-8" markdown="1">

<figure class="figure float-end w-50">
<a href="/img/hot_cell.jpg"><img class="figure-img img-fluid rounded"
src="/img/hot_cell.jpg"  alt="Picture of hot cell" width="800" height="600"></a> 
<figcaption class="figure-caption">Dealing with radiation is expensive (photo: ANL)</figcaption>
</figure>
Generally, nuclear power plants (NPPs) are more expensive **to build** than conventional plants
because of the required radiological protections. The process of converting mass to energy
by splitting atoms involves the emission of [radiation]({% link radioactivity.md %}) which
must be shielded, often by several feet of concrete.  Furthermore, the leftover atoms
produced in any reactor (e.g. fission products and transuranics) radiate their excess
energy quickly at first (requiring fail-safe cooling even after the chain reaction stops)
and then slowly for many years (requiring careful [nuclear waste]({% link waste.md %})
handling and disposal).

On the plus side, nuclear fuel contains roughly 2,000,000x more energy per mass than any
other form of fuel, providing many economic benefits:

- One fuel loading can last for 2 years, (whereas gas plants need continuous fuel supply
  via pipeline and coal plants need continuous supply via coal trains)
- Rock-bottom low lifecycle carbon emissions (12 gCO<sub>2</sub>-eq/kWh lifecycle)
- Very small waste footprint (whereas fossil fuel plants discharge their waste to the air, nuclear
  plants contain all their lifetime waste in dry casks).
- Very small land footprint
- [Billion-year sustainability]({% link nuclear-sustainability.md %})

Thus, nuclear plants have positive long-term attributes as energy systems, but they
require significant up-front capital cost. Unfortunately, modern economic analysis
methods today (involving the time value of money) weigh the early costs far higher than
later costs, so front-loaded nuclear energy struggles.

This page is about the economic struggles of nuclear and what can be done to alleviate
them so that it can continue to help out in the quest for long-term sustainable low-carbon
energy.

</div>

<!--<div class="col-md-4 sticky-md-top text-muted" style="height: calc(100vh - 3rem);overflow-y: auto" markdown="1">-->
<!--<div class="col-md-4 sticky-md-top mt-3 mb-5 my-lg-0 ps-xl-3 mb-lg-5 text-muted" style="height: calc(100vh - 3rem);overflow-y: auto">-->
<div class="col-md-4 mt-3 mb-5 my-lg-0 ps-xl-3 mb-lg-5 text-muted" >
<strong class="d-md-block h6 my-2">On this page</strong>
<hr class=" d-md-block my-2">
<div class="section-nav" id="tocContents">
<nav id="TableOfContents" markdown="1">

<!-- prettier-ignore -->
- Dummy list
{:toc}

</nav>
</div>
</div>

</div>
<div class="col-md-8" markdown="1">

## Early days

<a href="/img/costs_1961.jpg"><img
src="/img/costs_1961.jpg"  alt="Construction costs of nuclear reactors up to 1961"
class="img img-fluid float-end" style="max-width:300px" width="757" height="1034"></a>
After nuclear fission was discovered, humanity engaged in [significant efforts around the
world to build economical power plants]({% link reactor-history.md %}). This took about 20
years. Along the way, we experimented with dozens of different coolants, fuels, and
configurations. We tried liquid metal coolant, oil coolant, molten fuel, gas coolant,
nuclear superheat, sodium-graphite, sodium-deuterium, ..., the whole nine yards. In
the late 1950s, GE and Westinghouse achieved considerable reliability with medium-sized
light-water reactors and realized that by capturing economies of scale, they could find economical
power. By 1965, large-scale power plants were being sold commercially at costs competitive
with fossil fuel plants. Electricity use in the USA was growing at 7%/year and over 100
reactors were ordered to meet the demand.

## Costs rise and demand slows in the 1970s

The 1970s brought high construction interest rates, increasing operating experience, and
sharply slowing electricity demand. Because externalities and public proximity rise with
fleet size, Komanoff suggested that the strongest driver in costs of any power plant
system is the size of the fleet<sup>2</sup>.

### Retrofits

Early reactors built did not have the benefit of operating experience informing their
designs. As the fleet grew and encountered various events, safety and operational
retrofits were added to the fleet. The retrofits included the following<sup>1</sup>:

- After the 1975 [Browns Ferry
  fire](https://en.wikipedia.org/wiki/Browns_Ferry_Nuclear_Plant#Unit_1_fire), more
  redundancy in safety-related instrumentation/control cables was required, and they needed
  3-hour firewalls be installed between them.
- The [BWR Mark I
  containment](https://www.scribd.com/document/51168810/White-Paper-on-Mark-I-Containment) was reinforced
- BWR recirculation pipes were repaired after the [discovery of intergranular corrosion
  cracking](https://www.nrc.gov/docs/ML0037/ML003719804.pdf)
- PWR [steam generators required
  repair](https://www.nrc.gov/reading-rm/doc-collections/fact-sheets/steam-gen.html)
- Pipes and other components needed reinforcement via the NRC [Standard Review
  Plan](https://www.nrc.gov/reading-rm/doc-collections/nuregs/staff/sr0800/index.html)
- Retrofits related to the [Three Mile Island (TMI)
  accident](https://en.wikipedia.org/wiki/Three_Mile_Island_accident)

On average, these retrofits increased capital costs by about 28%. Counter to common
sentiments, the majority of these costs were **not from TMI**. Only 12% of retrofit costs were
related to TMI, with 50% from other regulatory drivers and 38% from utility initiated
operations-improving purposes<sup>1</sup>.

### Public concern grows, and so do regulatory guides and costs

As NPPs became better understood, larger, and more common, regulations on their licensing,
construction, and operation became more stringent.

<figure> <a href="/img/us-nuclear-regulatory-institutions.jpg"><img src="/img/us-nuclear-regulatory-institutions_sm.jpg"
      alt="Flow map depicting about 15 institutions flowing requirements through the NRC, utility to one nuclear reactor."
      class="img img-fluid center-block" width="1400" height="908"></a>
  <figcaption>A depiction of requirements flowing from numerous institutions into a US nuclear power plant (<a
      href="https://babel.hathitrust.org/cgi/pt?id=uc1.31210012721534&seq=183">Nuclear Powerplant Standardization,
      1985</a>)</figcaption>
</figure>

<figure> <a href="/img/federal-laws-applicable-to-nuclear.jpg"><img src="/img/federal-laws-applicable-to-nuclear.jpg"
      alt="Graph showing number of federal laws are applicable to nuclear vs. time. Large vertical spike in 1970s"
      class="img img-fluid center-block" width="1500" height="1933"></a>
  <figcaption>Very many federal laws were enacted in the 1970s that were applicable to nuclear plants, and everything else (<a
      href="https://babel.hathitrust.org/cgi/pt?id=uc1.31210012721534&seq=181">Nuclear Powerplant Standardization, 
      1985</a>)</figcaption>
</figure>
Other effects of growth and experience included<sup>1</sup>:

- The number of
  [engineering standards](https://www.astm.org/Standards/nuclear-technology-standards.html) applied to
  nuclear equipment rose from 400 in 1970 to 1800 in 1978.
- The number of [NRC guides and
  positions](https://www.nrc.gov/reading-rm/doc-collections/reg-guides/index.html) increased from 4 in 1970 to 304 in 1978.
- Quantities of concrete, steel, cable, cable tray, and conduits needed in a plant all
  basically doubled between 1973 and 1978 to protect from internal missiles, pipe whip, and seismic
  events.
- Improved **quality assurance (QA)**
  programs were instated requiring careful inspection, qualification, and monitoring of
  safety-related equipment. Between 1967 and 1980, per-kilowatt engineering labor increased 9-fold
  and craft labor increased 5-fold.
- Construction times rose from 5.5 years to 12
- [Inflation escalated](https://en.wikipedia.org/wiki/File:US_Historical_Inflation.svg) the costs of commodities
- [Interest rates
  grew](https://www.investopedia.com/articles/economics/09/1970s-great-inflation.asp) from less than 8%/year to up to 14%/year.

Contract terms with construction companies became cost plus arrangements, which were
poorly aligned with project success. Contractors maximized revenue with poor labor
productivity.

Where small modifications to cable installations would typically be field corrected,
nuclear construction required that a change be sent back to the engineer, added to the
drawings, tagged, reviewed, and inspected. Paperwork obsoleted on the job site often lost
important notes. All impact wrenches had to have their automatic cutoffs calibrated twice
daily. Costs spiraled out of control.

Some more examples of changes include<sup>2</sup>:

- Triaxial accelerometers and spectrum recorders were added to much equipment, piping, and
  containment.
- Reg Guide 1.117 required protection from 360 mph tornado winds, in some cases increasing
  building wall thickness from 18 inches to 24.
- Drain systems for firefighting waterflow had to both prevent fire from spreading and
  also sample water for radiation.
- Swing diesels at multiunit plants were prohibited by RG 1.81.
- Liquid radwaste had to be solidified before shipping with cement systems costing $20/kW.
- Anti-sabotage measures attempted to avoid any one person in the maintenance crew from
  working on a set of redundant equipment

By the mid-1970s, NPP cancellations were rolling in due to the unexpected complexities and
costs. The [half-finished Marble Hill
NPP](https://en.wikipedia.org/wiki/Marble_Hill_Nuclear_Power_Plant) was cancelled. 4 out
of the 5 WPPS reactors were cancelled. Today, half-built old NPPs are still found in many
parts of the USA.

<div class="card border-primary">
<p class="fs-5 card-header text-primary">Coal plant costs rose too</p>
<div class="card-body">
<p class="card-text" markdown="1">
In the 1970s, coal plants also suffered cost escalation due to growing fleet size. Public
concern over deadly air pollution led to regulations such as the [Clean Air
Act](https://en.wikipedia.org/wiki/Clean_Air_Act_(United_States)) which required the
addition of scrubbers, adding 26% to coal capital costs<sup>2</sup>. Later concerns about
acid rain added more.
</p>
</div>
</div>

## The astounding rise of capacity factor

All those improvements in quality and redundancy did cost a lot to install, but they
arguably had a massive payback in terms of operating efficiency.

In 1985, the capacity factor (the fraction of the time the plant is producing
its full rated capacity) of most plants was in the 50%–60% range, with only a few reaching
into the 70s. Issues with pipe cracking, water chemistry, steam generators, turbines,
generators, and refueling all led to downtime. Many analysts in the 1980s predicted that
NPP capacity factors would never exceed 60%–65%<sup>1,2</sup>. However, between 1985 and
2000, the US fleet average capacity factor rose astoundingly from under 60% to well above
90%<sup>3</sup>.

<figure> <a href="/img/nuclear-capacity-factors-2019.png"><img
src="/img/nuclear-capacity-factors-2019.png" alt="US nuclear capacity factors through 2019"
class="img img-fluid center-block" width="1100" height="700"></a> <figcaption>The capacity factors of the US
nuclear fleet has risen amazingly since the 1970s</figcaption> </figure>

With the plants producing power more of the time, electricity sales revenue went up
proportionally, and the economic challenges of the 1970s were effectively licked, even
with the more stringent regulatory regime. Still, events like TMI, the acceleration of
anti-nuclear sentiment and pop-culture, and the unexpected reduction in energy demand
flattened out the nuclear growth curve.

<figure> <a href="/img/pris-rx-vs-time.png"><img
src="/img/pris-rx-vs-time.png" alt="Nuclear capacity vs. time from IAEA"
class="img img-fluid center-block" width="1021" height="567"></a> <figcaption>Total capacity of nuclear power
in different world regions. Between 1975 and 1988 the world added 250 GW of 
carbon-free nuclear capacity. That's 20 GW/year! (from <a
href="https://www.iaea.org/resources/databases/power-reactor-information-system-pris">IAEA PRIS</a>)</figcaption> </figure>

Outside the US, many countries took a focused single-design focused approach. France
chose the PWR and produced them in serial. South Korea did similar. Japan largely
chose BWRs. Construction trends in these countries are described in detail in
Lovering, 2016<sup>9</sup>. The Korean approach of choosing one design,
optimizing the heck out of it, and building lots of them is described lucidly
by KunMo Chung in [this enlightening Titans of Nuclear podcast
episode](https://www.lastenergy.com/titansofnuclear/experts/KunMoChung).

## Nuclear renaissance?

Starting around 2003, phenomenal NPP operation and capacity factors combined with growing
concerns about climate change and volatile fossil fuel prices to spur what we all called a
Nuclear Renaissance. We expected new builds to start happening again in the USA, largely
featuring new, simplified, and safer reactors like the AP1000 and ABWR. These reactors
were designed with the modern nuclear regulatory regimes in mind and featured major
reductions in complexity by focusing on natural safety systems. At the same time, concerns
over climate change were becoming more serious and widespread. With nuclear being very
nearly carbon-free, nuclear enrollments soared at universities.

## The current situation

As of 2020, the peaceful atom now churns away in 450 commercial nuclear power plants
around the world, generating nearly 400 gigawatts of clean-air electricity without carbon
emissions. But it has not replaced fossil fuel worldwide, which remains above 80% of the
world's primary energy. Indeed in many parts of the world fossil fuel is replacing it. The
direct reason for this is economics: it is often more expensive to prop up and operate a
nuclear industry than it is to build a fracked natural gas turbine or coal plant.

<div class="alert alert-success">
The <a href="https://pris.iaea.org/pris/">IAEA's Power Reactor Information System</a> has
maps and databases of operating power reactors.
</div>

### Existing plants challenged by cheap fracked natural gas

In the USA, fracking and horizontal drilling have opened up vast new resources of natural
gas, which is better than coal from an air pollution point of view, but about as bad from
a carbon-emissions point of view (when you factor in well and pipeline leaks).
Additionally, natural gas turbines are highly efficient, finely tuned machines. A large
unit can be built for $1B in a few years and operated by a small crew. They ramp up and
down in power readily. As a result, electricity prices in deregulated markets have fallen.
As portable liquefied natural gas (LNG) export ports activate in the Gulf of Mexico, cheap
American fracked gas is now influencing the world energy markets.

<figure> <a href="/img/us_primary_energy.png"><img
src="/img/us_primary_energy.png" alt="US primary energy vs. time graph from EIA"
class="img img-fluid center-block" width="1200" height="780"></a> <figcaption>Coal is reducing and largely being replaced by fracked natural gas (Source: <a href="https://www.eia.gov/energyexplained/us-energy-facts/">US EIA</a>)</figcaption> </figure>

Nuclear plants do not benefit from the new access to cheap fracked fuel and experience
this as a reduction in electricity sales revenue. Thus, the nuclear industry must reduce
its operating costs to survive.

The NEI published many results from their [Delivering the Nuclear
Promise](https://www.nei.org/resources/delivering-the-nuclear-promise) effort, attempting
to pinpoint the highest-impact efficiency gains for the operating fleet. This included a
list of Efficiency Bulletins that go into some detail about a few dozen key operational
inefficiencies that can be improved upon.

Meanwhile, clean energy mandates are varied in whether or not they include nuclear energy. The
environmentalist movement itself dates back to opposition against atmospheric nuclear
weapons testing, and nuclear power plants have long been associated with them (an
association not helped by accidents at Three Mile Island, Chernobyl, and Fukushima).

But the low-carbon nature of nuclear power is clear and undisputed, and the [actual
data](https://ourworldindata.org/safest-sources-of-energy) comparing the health
effects of fossil fuels (~6 million deaths/year) to nuclear (up to 4000 deaths ever) is
hard to ignore. The ensuing debate here reaches well beyond science and into personal
identity itself. Progress is being made as this identity issue is being [recognized by
climate-inspired advocates](https://www.lastenergy.com/titansofnuclear/experts/benheard) of nuclear energy.

### New builds

Recent new construction of nuclear plants in the west has been fraught with boondoggle.
The troubles with the Westinghouse AP1000 have been the most distressing to me personally,
since the design was to be the conquering hero of the Nuclear Renaissance I was so excited
about in nuclear engineering undergrad back in the mid-2000s. The July 2017 cancellation
of the two AP1000s at [VC
Summer](https://en.wikipedia.org/wiki/Virgil_C._Summer_Nuclear_Generating_Station#Units_2_and_3),
the astronomical [delays and overruns at Plant
Vogtle](https://en.wikipedia.org/wiki/Vogtle_Electric_Generating_Plant#Units_3_and_4), and
the [bankruptcy of
Westinghouse](https://en.wikipedia.org/wiki/Westinghouse_Electric_Company#2017_Chapter_11_bankruptcy)
were all devastating.

Late-stage regulatory-enforced [re-design of the aircraft impact shield building for
AP1000s caused part of the
delay](https://www.ans.org/news/article-1646/root-cause-of-vogtle-and-vc-summer-delays/),
but a Bechtel report released by the South Carolina Governor's office highlights [lack of
experience, contract misalignment, and lack of detailed engineering
design](https://www.world-nuclear-news.org/Articles/US-governor-releases-report-on-VC-Summer-flaws).

Elsewhere, the EPR builds in Finland (Olkiluoto 3), France (Flamanville 3), and the UK
(Hinkley Point C) are all many years late and many billions of Euros overbudget.

In China, the Taishan EPRs fared better and entered commercial operation in 2018
and 2019. In fact, 9 new gigawatt-class PWRs entered commercial operation in 2018, all in
Russia and China. The Russians, South Koreans, and (before Fukushima) Japanese have
effectively perfected their standardized large LWR designs and can deliver them in
reasonable times and budgets. China now has experience building a wide variety of
different reactor models.

  <figure> <a href="/img/PWR_construction_kudankulm_lg.jpg"><img
src="/img/PWR_construction_kudankulm_lg.jpg" alt="Nuclear plant under construction"
class="img img-fluid center-block" width="2048" height="1157"></a> <figcaption>PWR Under construction in India
(Credit <a href="https://www.flickr.com/photos/iaea_imagebank/3441138290">IAEA CC
BY-SA-2.0</a>)</figcaption> </figure>

## Improving modern nuclear power economics

Many attempts to reduce costs of nuclear power have continued through the years and are
ongoing today.

### The OECD/NEA capital cost study

Though it was more than 20 years ago, the OECD/NEA got together and a group of nuclear
experts from 14 nations to discuss their experiences and find ways to improve. The
findings were published in a report: [Reduction of Capital Costs of Nuclear Power
Plants](https://www.oecd-ilibrary.org/nuclear-energy/reduction-of-capital-costs-of-nuclear-power-plants_9789264180574-en).
The experts concluded that the following will help nuclear economics:

- **Increase plant size** to capture economies of scale. Canada found that 2x 881 MWe CANDUs
  were 75% the cost of 1x 670 MWe unit. France cut costs by more than 2x by scaling from
  300 MWe to 1350 MWe. The US provided data suggesting a 35% reduction in cost going from
  600 MWe to 1300.
- **Standardization and construction in series** — This was found to have large
  potential for capital cost reduction: between 15% and 40%. Building in series avoids continued
  first-of-a-kind (FOAK) efforts and increases productivity. FOAK costs include functional
  studies, technical specifications, general layout, detailed design of civil structures,
  buildings, equipment, piping, and cabling, drawing up test/commissioning procedures, operating
  documents, safety studies, and equipment qualification.
- **Multiple unit construction** — By sharing siting, licensing costs, site labour, and
  common facilities, up to 15% capital cost reduction can be achieved.
- **Improved construction methods** were expected to make modest improvements, more so to
  construction schedule than overnight cost. In particular, open-top access reduced
  construction duration by 15% in Canada. Modularization reduced costs by 1.4–4%.
  Slip-forming techniques can lead to 5% reduction in schedule. Appropriate sequencing of
  contractors can cut total cost by 6–8%.
- **Design Improvement** — Design takes up about 10% of the total capital costs of a NPP.
  Improving quality and efficiency of the design process can help. Additionally, design
  that optimize plant arrangements, accessibility, and simplification were expected to be
  impactful. Successes in the ABWR, AP600 (which was later uprated to AP1000 due to
  economies of scale), System 80+, etc. were listed as evolved designs.
- **Improved procurements, organizational, and contractual arranagements** — Turnkey
  arrangements vs. Multiple Package Contract vs Split Package Contract approaches were
  compared. No meaningful preference was found.

### The MIT Future of Nuclear report

In 2018, MIT issued a report entitled [The Future of
Nuclear Energy in a Carbon-Constrained
World](https://energy.mit.edu/research/future-nuclear-energy-carbon-constrained-world/).
The study highlighted the fact that nuclear still only provided 5% of the global energy. It studied modern trends and concluded that US and European new builds demonstrate
repeated failure of construction management. They recommended:

- **Complete detailed design** prior to construction
- Use proven supply chain and **skilled workforce**
- **Incorporate manufacturers and builders into design teams early**
- Appoint single primary **contract manager with experience**
- Establish contract structure that **aligns all actors with project success**
- Enable a flexible regulatory environment that can **accommodate small unanticipated
  changes in design and construction quickly**.
- Do more **serial manufacturing of standardized plants**
- Shift to reactor designs with **inherent and passive safety** features
- Use policy to level the playing field for all low-carbon generation technologies (e.g.
  **incorporate CO<sub>2</sub> into the cost of energy**)
- Governments should establish reactor sites where companies can **deploy prototypes**
- Governments should fund prototype testing and commercial deployment via licensing cost
  share, R&D cost share, technology milestone funding, and production credits for
  successful demonstration of new designs

### ETI Nuclear Cost Driver report

In April 2018, ETI published [a
report](https://www.lucidcatalyst.com/the-eti-nuclear-cost-drivers)
about the cost drivers of nuclear projects (here's the [press
release](https://www.world-nuclear-news.org/Articles/Identifying-the-cost-drivers-of-nuclear-projects)).
The key findings from their research and analysis reached the following findings for cost-effective nuclear:

- Complete design before construction
- Use best contracting practices
- Develop multiple units at a single site
- Innovate to improve alignment with labor
- Tie government support to successful application of cost reduction measures
- Incentivise learning
- Seek government financing
- Transform regulations to focus on cost-effective safety

Some of these findings are starting to sound familiar!

### Advanced reactor designs

Regarding advanced designs like molten salt reactors, sodium-cooled fast reactors,
gas-cooled reactors, and so on, MIT found that they may struggle to compete with mature
LWR designs. Furthermore, they suggested that most cost reductions can be done regardless
of the particularities of the core and fuel cycle.

Still, the potential simplicity allowed by truly passive safety systems is intriguing. The
allure of "rebranding" nuclear with new designs touting superior performance is also
strong, and has played a role in a wave of private investment in [small advanced nuclear
companies](https://www.thirdway.org/report/the-advanced-nuclear-industry). This kind of
investment is very exciting and powerful. It must take care, however, to avoid simply
repeating history with previous advanced reactor efforts. Success in new reactor
development is so much more than restarting new reactor development. Innovative approaches
that are resilient to "unexpected" technical challenges and long equipment qualification
processes are called for. Of course, restarting the work is an essential prerequisite to
success.

Michael Shellenberger has [argued that advanced reactors have always been more expensive
to build and
operate](https://www.forbes.com/sites/michaelshellenberger/2018/07/18/if-radical-innovation-makes-nuclear-power-expensive-why-do-we-think-it-will-make-nuclear-cheap/#64dd7d0f489f)
due to their complexities and lack of supply chain. He suggests we build as many
standardized LWRs as possible to decarbonize with what we know ASAP, and then use the
profits from that success to develop longer-term reactors (like breeders). The debate here
is an old one: is it possible to make large-scale economic nuclear power with LWRs, or do
we need to push new designs to have a chance? Shellenberger argues that due to experiences
in Korea and France, we know for a fact that LWRs can decarbonize at massive scale
and so we should just do that now rather than hoping for success in highly-uncertain
advanced reactor development projects.

A middle-ground approach was that promoted by Alvin Weinberg later in his life. In his
1985 paper _The Second Nuclear Era_, he promoted [PIUS
PWR](https://www.iaea.org/sites/default/files/publications/magazines/bulletin/bull31-3/31302392529.pdf),
where a boron density lock is arranged above the core in a pre-stressed concrete reactor
vessel. There are no control rods. It is exceedingly difficult to postulate any event,
including sabotage, that can challenge the reactor. In a post-Chernobyl world, the
simplicity and safety of PIUS may be what the world demands.

### Small reactors: economies of scale vs. economies of mass production

The distressing boondoggle large LWR builds in the West have pushed the nuclear industry
towards a promotion of small modular reactors (SMRs). Being smaller, these technologies
are easier to develop, cheaper to build (in absolute dollars, not dollars/kW), and less
taxing from a safety point of view. It is hypothesized that factory production will enable
Henry Ford-esque assembly line production efficiencies for large numbers of small,
rail-shippable plant components. Of course, this is a major departure from past wisdom and
successes showing that bigger is cheaper.

I can't help but think of the economic non-starter military microreactors of the
Army Nuclear Power Program, which were quoted back then as being 10x too expensive, even
with wartime oil prices to compete with. And the early LWRs, which necessarily had to
scale up to compete.

On the other hand, starting with small reactors, shaking them down in fringe high-cost
markets, innovating relatively rapidly with multiple units while bootstrapping new
equipment, regulation guides, and suppliers is the only way new reactors have been
developed in the past. If someone can achieve economies of mass production that meet and
then exceed economies of scale with a small reactor along the way, then that's a great
bonus.

### Economies of scale AND economies of mass production?

One has to wonder, is there a way to achieve economies of scale and economies of mass
production at the same time? Around 1970, Westinghouse asked this question, and also tried
to deal with the ever-present NIMBY effect near new power plants at the same time. They
came up with a fascinating project to achieve it. They were struggling to find appropriate
sites along the Atlantic coast, but utilities had significant energy demand from oil
refineries.

They came up with the idea of building a gigantic production yard near the sea and using
it to produce 4 large LWRs on huge floating platforms every year. The floating NPPs would
be delivered by sea and be installed within 3 miles of the shore in an artificial lagoon
made of giant concrete cruciform jacks. They formed a joint venture with Newport News
called _[Offshore Power Systems](https://en.wikipedia.org/wiki/Offshore_Power_Systems)_, bought half of [Blount Island in Jacksonville,
FL](https://www.google.com/maps/place/Blount+Island/@30.4007774,-81.5309668,3061m/data=!3m1!1e3!4m5!3m4!1s0x88e5b2db72d93ddb:0xb75855a41b10e03e!8m2!3d30.3996163!4d-81.5294716?hl=en),
hired 1000 people, and started building the site and preparing the design and regulatory
documents.

<div class="row">
<div class="col-md-6">
<figure>
<a href="/img/OPS_SER_1981.jpg"><img class="img-fluid"
src="/img/OPS_SER_1981.jpg"  alt="Safety Evaluation Report for Offshore Power Systems
floating nuclear power plants" width="578" height="728"></a> 
<figcaption><p>A SER from OPS's first 8 plants</p></figcaption>
</figure>
</div>
<div class="col-md-6">
<figure>
<a href="/img/ops-shielding.jpg"><img class="img-fluid"
src="/img/ops-shielding.jpg"  alt="OPS Shielding graphic " width="848" height="538"></a> 
<figcaption><p>A graphic showing one of the assembly line steps of a gigantic PWR</p></figcaption>
</figure>
</div>
</div>

<div class="alert alert-success" markdown="1">
<b>Update</b>: There's now [a full page on OPS]({% link offshore-nuclear-plants.md %}).
</div>

This sounds crazy at first, but on second glance it actually is an incredible idea. From a
safety point of view, you decouple from earthquakes and design to handle hurricanes and
ship collisions. The biggest safety concern in a LWR is losing cooling water, but at sea
there is infinite water. Plus in the absolute worst case, there are very few people around
who can be injured by a black-swan event (meteorite, etc.). From a cost perspective, it
hits all the marks: standard design, experienced construction crew, factory production,
controlled construction environment.

The NRC did significant safety analysis of these systems and the safety was looking fine.

So what happened? The 1973 oil shocks killed demand off the New Jersey coast. OPS delayed
for a few years and ended up kicking the bucket, not because it was a bad idea, but
because it was the wrong time.<sup>4</sup>

If you want to see what rapid decarbonization at scale could look like, look no further
than OPS.

At the moment, Russia and China are working on Floating NPPs for fringe energy purposes.
The [Akademik Lomonosov](https://en.wikipedia.org/wiki/Akademik_Lomonosov) began
operations in December, 2019.

## Conclusions

- Nuclear reactors were really expensive at first
- From 1947-1965 a bunch of teams built dozens of crazy reactors competing to make one of them cheap
- In 1965, large LWRs (pressurized and boiling) broke through and got cheap
- Throughout the 1970s, operating experience made LWRs more expensive
- Most of the cost increases were due to specific fairly serious incidents
- Costs were rising rapidly well before TMI
- The maturing industry and design delivered stellar operating performance and survived
  and thrived well into the 2000s
- Fracked natural gas came along and screwed up the economics even though it is
  high carbon
- If markets valued the low-CO<sub>2</sub> nature of nuclear, they'd be doing better
- Multiple hypothetical approaches to reduce nuclear costs are ongoing. No one knows for
  sure if any of them will work, or which one will work best
- Factory-produced large reactors on floating platforms is a surprisingly intriguing idea
  to make reactors cheap

2019 saw some [pretty impressive accomplishments in nuclear](https://www.powermag.com/top-6-nuclear-power-achievements-of-the-year/). If we find and deliver on good ways to cut costs while improving safety, nuclear technology will have a larger role to play in decarbonizing our energy systems.

## References

1. Phung, "Economics of Nuclear Power: Past Record, Present Trends, and Future
   Prospects", _Energy_, 10, 8 (1985). [doi:10.1016/0360-5442(85)90004-0](<https://doi.org/10.1016/0360-5442(85)90004-0>)
2. Komanoff, Charles. _Power plant cost escalation: nuclear and coal capital costs,
   regulation, and economics_. Vol. 12. Van Nostrand Reinhold Company, 1981. (Full book
   freely [available from the
   author](https://komanoff.net/nuclear_power/Power_Plant_Cost_Escalation.pdf))
3. Nuclear Power Annual Review, US EIA
   [EIA](https://www.eia.gov/totalenergy/data/annual/)
4. Rod Adams, [Offshore Power Systems: Big Plants for a Big
   Customer](https://atomicinsights.com/offshore-power-systems-big-plants-for-big-customer/)
5. OECD, [Reduction of Capital Costs of Nuclear Power Plants (2000)](https://www.oecd.org/en/publications/reduction-of-capital-costs-of-nuclear-power-plants_9789264180574-en.html)
6. Komanoff, [10 blows that stopped nuclear
   power](https://komanoff.net/nuclear_power/10_blows.php) (1991)
7. MIT, [The Future of Nuclear Energy in a Carbon-Constrained
   World](https://energy.mit.edu/research/future-nuclear-energy-carbon-constrained-world/),
   2018
8. [ETI Nuclear Cost Drivers Project Summary Report](https://www.lucidcatalyst.com/the-eti-nuclear-cost-drivers)
9. Lovering, Historical construction costs of global nuclear power reactors, _Energy Policy_, 91, (2016) doi:[10.1016/j.enpol.2016.01.011](https://doi.org/10.1016/j.enpol.2016.01.011)
10. [DOE/NE-0009 Power Plant Capital Investment Cost Estimates: Current Trends and Sensitivity to
    Economic Parameters](https://digital.library.unt.edu/ark:/67531/metadc1074451/) (1980)

## See Also

1. Testimony of John Crowley, [Nuclear Powerplant Standardization, 1985](https://babel.hathitrust.org/cgi/pt?id=uc1.31210012721534&seq=175)
2. Phung, Theory and evidence for using the economy-of-scale law in power plant economics, 1987 [ORNL/TM-10195](https://doi.org/10.2172/6304295)
