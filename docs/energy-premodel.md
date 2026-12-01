# ENERGY / FIELD — pre-model energy screen

## Result in one line

The supplied concept package does **not** establish an Energy / FIELD energy benefit. It leaves daily wet feed rate, feedstock composition, the digester's working volume, gas yield, heat demand, and the final use of gas undefined. This page adds an assumption-bound screening estimate to show what those gaps could mean; it is not a forecast for the proposed unit.

## What comes from the concept PDF

The source set specifies an M02 external envelope of 24 × 24 × 36 in and an M03 external envelope of 48 × 36 × 60 in. It explicitly says the M03 dimensions are not a validated working volume or gas-yield specification, flags actual daily wet-organics mass and composition as open inputs, and warns that electric process heat can exceed recovered energy. The M04 function remains a provisional interpretation of “gel infusion electric block.” This model treats it as a metered electric heater serving a closed secondary heat loop; it does not assume a gas burner, CHP unit, generator or export connection.

## Literature-bounded methane-potential calculation

This screen combines the measured mesophilic food-waste characteristics in Banks et al. (23% total solids, with volatile solids equal to 92% of total solids) with two reported mesophilic methane yields: 0.245 m³ CH₄/kg VS from a bench batch study and 0.39 m³ CH₄/kg VS from a 1.5 m³ long-running pilot study. Those studies used different feed mixes and reactor scales; they are reference bounds, not a validated yield range for this concept.

Methane energy uses 35.9 MJ/Nm³ (standard cubic metre, 0°C and 1 atm) from the European Commission JRC reference table, converted by 3.6 MJ/kWh.

```text
VS per kg wet input = 0.23 kg TS/kg wet × 0.92 kg VS/kg TS
                     = 0.2116 kg VS/kg wet

Gross methane energy per kg wet input
  = 0.2116 × (0.245 to 0.390) Nm³ CH₄/kg VS × 35.9/3.6 kWh/Nm³
  = 0.52 to 0.82 kWh/kg wet input

Gross daily methane LHV = wet feed rate × 0.52 to 0.82 kWh/kg
Annualized screen = daily gross LHV × 365 days
```

| Illustrative wet feed rate | Gross methane LHV, daily | Gross methane LHV, annualized |
| ---: | ---: | ---: |
| 1 kg/day | 0.52–0.82 kWh/day | 189–300 kWh/year |
| 3 kg/day | 1.55–2.47 kWh/day | 566–901 kWh/year |
| 5 kg/day | 2.58–4.11 kWh/day | 943–1,502 kWh/year |

These are **gross chemical energy in modeled methane**, not electricity, hot water, a utility bill reduction, energy exported, or net energy. Annual values assume a continuous 365 days at the selected feed rate, which a future pilot must validate.

## First heat-loss comparison

The M03 external dimensions imply a full rectangular-box surface area of approximately 8.73 m². The simple screening formula is:

```text
Qloss = U × A × ΔT × 24 h / 1000
```

For a sensitivity check only, assume an overall enclosure U-value of 0.5–1.0 W/m²K. This value is not in the PDF or a tested construction specification.

- At a 35°C process target and 20°C service-room ambient (ΔT = 15 K), modeled full-envelope loss is about **1.57–3.14 kWh/day**.
- At the same target and −5°C outdoor ambient (ΔT = 40 K), the sensitivity range is about **4.19–8.38 kWh/day**.

At 3 kg/day feed, the gross methane LHV screen (1.55–2.47 kWh/day) is already comparable to the 20°C full-box heat-loss range and below the −5°C outdoor sensitivity. At 5 kg/day, the gross range is 2.58–4.11 kWh/day, which still does not clear the outdoor sensitivity range. The real vessel may have a smaller active surface than the enclosure, and thermal bridges, airflow, process heat, mixing, pumping, controls, gas cleaning, downtime and the use of dilution water are not modeled. Because the vessel, insulation and operating location are undefined, this comparison cannot establish a net balance.

## Household-scale reference (illustrative three-home case)

To make the gross potential legible at building scale, consider a simple allocation: **three households supply 3 kg/day total**, or **1 kg/day per household**. Dividing the existing 1 kg/day model scenario by that household allocation gives **189–300 kWh/year of gross methane LHV per household** (assuming continuous operation for 365 days). This is not an observed household food-waste rate or a recommended reactor loading.

For a New York reference, EIA's 2020 RECS table reports **6,916 kWh/year of site electricity per New York household**. On a raw energy-content scale, 189–300 kWh is **about 2.7–4.3%** of that annual electricity benchmark. The comparison is only a scale marker: modeled methane LHV is chemical fuel energy, while the EIA figure is electricity consumed at the home. There is no defined conversion equipment, conversion efficiency, export connection, or validated household feed allocation. It must not be presented as 2.7–4.3% bill savings or electricity offset.

The screening model also estimates total M03 enclosure heat loss of 574–1,148 kWh/year at 20°C room temperature and 1,530–3,060 kWh/year at −5°C ambient for the 3 kg/day case. Divided by three households, that is roughly **191–383 kWh/household/year indoors** or **510–1,020 kWh/household/year in the cold outdoor sensitivity**. The indoor thermal demand is already comparable to or above the gross methane potential per household. This highlights why no positive building-energy contribution is established.

The EIA benchmark is from [Table CE8.5.M.2020, New York row](https://www.eia.gov/consumption/residential/data/2020/c%26e/pdf/CE8.5.M.2020.AverageSiteElectricityConsumption.pdf#page=5), an EIA Residential Energy Consumption Survey estimate.

## What the result says—and does not say

- A warm feedstock and well-insulated, sheltered pilot could change the heat balance materially.
- Outdoor operation in cold weather could consume more heat than the modeled gross methane contains at these example feed rates.
- Even a positive thermal margin would not imply useful electricity. No gas-to-electric conversion or gas-use package is defined.
- No GHG reduction is calculated. That requires a measured waste counterfactual, methane leakage, actual utility displacement, residue fate, and operating energy.
- The M03 gross external dimensions cannot be treated as working volume. None of the example feed rates is certified as feasible for the concept envelope.

## Next measurements that turn this into a project model

1. Weigh and characterize at least several weeks of actual source-separated feedstock: wet mass, TS, VS, contaminants and seasonal mix.
2. Select a qualified reactor configuration and working volume; set loading and retention targets from bench and pilot results.
3. Meter electric input separately for heat, mixing, pumps, controls and ventilation; measure process temperatures, gas flow and methane fraction on a calibrated basis.
4. Measure heat delivered to the process and any indirect water loop, with ambient temperature and wall-surface temperatures logged.
5. Report uptime, cleaning labor, rejected mass, gas flaring or safe disposition, digestate samples, and uncertainty.

## Source references

- User-supplied preliminary design package, 14 sheets, revision 0, dated 29 November 2026; used for module dimensions and limitations. It is not redistributed in this repository.
- Banks, C. J. et al. (2008), [A pilot-scale comparison of mesophilic and thermophilic digestion of source segregated domestic food waste](https://eprints.soton.ac.uk/74253/1/Banks_et_al_2008_pilot-scale_comparison_-_scholar_text.pdf). This study reports the 23% TS / 92% VS-of-TS sample and a mesophilic pilot methane yield of 0.39 m³ CH₄/kg VS added.
- Liu, G. et al. (2009), [Effect of feed to inoculum ratios on biogas yields of food and green wastes](https://doi.org/10.1016/j.biortech.2009.03.081). Its mesophilic food-waste batch result includes 245 mL CH₄/g VS at the tested feed/inoculum ratio of 3.1.
- European Commission Joint Research Centre, [Solid and gaseous biofuels reference properties, methane appendix](https://publications.jrc.ec.europa.eu/repository/bitstream/JRC76057/reqno_jrc76057_default_values_report__online_version1.pdf). The cited table gives methane LHV of 35.9 MJ/Nm³ at 0°C and 1 atm.
