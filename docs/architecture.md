# System architecture

## Material and energy path

1. **Smart terminal:** measure incoming source-separated organics and log contamination.
2. **Intake + sort:** remove packaging and unsuitable material with cleanable, serviceable components.
3. **Digester:** contained anaerobic process study with monitored temperature, pressure, feed, and retention conditions.
4. **Thermal block:** explore heat exchange and process heat management with independent metering.
5. **Hot water:** isolated heat-exchanger demonstration loop; not potable water without separate design and validation.
6. **Toxicity / safety chain:** detect process hazards, isolate gas, provide engineered ventilation and pressure relief, and test residue before any proposed use.

Preliminary external envelopes from the supplied PDF: M02 intake/sort 24 × 24 × 36 in; M03 digester 48 × 36 × 60 in. The M03 dimensions are not a working-volume or gas-yield specification. The M03 vessel, headspace, relief and gas holder are intentionally unspecified pending specialist engineering. M03 must be a separate ventilated plant-room or outdoor utility module, never inside the kitchen cabinet or occupied living space.

The diagram is conceptual. Pipe routing, valves, interlocks, materials, ratings, capacity, controls, and installation must be set by qualified engineers and authorities having jurisdiction.

## Control boundaries

AI may recommend feed scheduling and maintenance only. A deterministic safety PLC or hardwired interlocks own shutdowns. The system must remain safe if cloud, internet, or AI is unavailable. Gas detectors for methane and hydrogen sulfide must be selected/calibrated by qualified professionals; consumer air-quality sensors are not life-safety devices.

## Information architecture

Local, timestamped records should keep raw observations (mass, temperature, pressure, gas composition, energy input/output, downtime, maintenance) distinct from derived metrics. Store calibration, operator, batch identity, uncertainty, and missing data. Do not label output as renewable or safe without a validated accounting boundary and test evidence.
