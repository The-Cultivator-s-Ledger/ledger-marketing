---
title: "Vapor Pressure Deficit in Cannabis Cultivation: What It Measures, What the Research Shows, and What We Still Need to Learn"
description: "An evidence-focused examination of VPD in cannabis cultivation, including its underlying physics, measurement methods, commonly cited target ranges, physiological research, and unresolved questions."
pubDate: 2026-12-09
resourceType: "deep-dive"
topics:
  - vapor-pressure-deficit
  - environmental-control
  - plant-physiology
  - measurement
  - cannabis-research
---

# Vapor Pressure Deficit in Cannabis Cultivation: What It Measures, What the Research Shows, and What We Still Need to Learn

**Evidence status:** The physical principles underlying vapor pressure deficit (VPD) are well established. Environmental measurement methods are also well documented. Cannabis-specific evidence is growing, but important questions remain about how VPD interacts with cultivar, developmental stage, lighting, root-zone water availability, and other environmental conditions.

Vapor pressure deficit is one of the most frequently discussed environmental measurements in controlled-environment cultivation. It appears in grow-room charts, environmental controllers, cultivation guides, and discussions of plant transpiration. It is often presented as a number that growers can adjust to improve plant performance.

That presentation can make VPD seem more straightforward than it is.

VPD describes the difference between saturation vapor pressure and actual vapor pressure. It is a useful way to characterize the atmospheric demand for water vapor. It does not directly measure transpiration, water uptake, stomatal behavior, photosynthesis, or plant health.

The distinction matters. A VPD value can describe an environmental condition, but it cannot independently establish whether a plant is responding well to that condition.

This deep dive examines the physical meaning of VPD, the difference between air VPD and leaf-to-air VPD, the origins and limitations of commonly circulated cannabis target ranges, and what published research can—and cannot—tell us. It also examines the measurement practices necessary to make VPD data meaningful.

The objective is not to establish another universal target chart. It is to provide a technically sound foundation for measuring, interpreting, and evaluating VPD in cannabis cultivation.

## Understanding vapor pressure deficit

### What vapor pressure describes

Water molecules continuously move between liquid and vapor phases. At a given temperature, air in equilibrium with a water surface has a characteristic water-vapor pressure called the saturation vapor pressure.

Saturation vapor pressure increases with temperature. Warmer air has a higher saturation vapor pressure than cooler air.

Actual vapor pressure describes the water vapor currently present in the air. Relative humidity expresses actual vapor pressure as a percentage of saturation vapor pressure at the same air temperature.

The relationship is:

$$
RH = \frac{e_a}{e_s(T_{air})}\times100
$$

Where:

- \(RH\) is relative humidity, expressed as a percentage.
- \(e_a\) is actual vapor pressure.
- \(e_s(T_{air})\) is saturation vapor pressure at air temperature.

VPD is the difference between saturation vapor pressure and actual vapor pressure:

$$
VPD = e_s(T)-e_a
$$

A larger deficit means the actual vapor pressure is farther below saturation. A smaller deficit means the air is closer to saturation.

VPD is commonly expressed in kilopascals (kPa).

### Calculating saturation vapor pressure

A commonly used approximation for saturation vapor pressure over liquid water is the Tetens equation:

$$
e_s(T)=0.6108\exp\left(\frac{17.27T}{T+237.3}\right)
$$

Where:

- \(T\) is temperature in degrees Celsius.
- \(e_s(T)\) is saturation vapor pressure in kPa.

The equation is an approximation widely used in agricultural and environmental calculations. FAO Irrigation and Drainage Paper 56 provides this formulation for calculating saturation vapor pressure.

Actual vapor pressure can then be estimated from air temperature and relative humidity:

$$
e_a=e_s(T_{air})\times\frac{RH}{100}
$$

Air VPD is:

$$
VPD_{air}=e_s(T_{air})-e_a
$$

Combining the equations gives:

$$
VPD_{air}=e_s(T_{air})\times\left(1-\frac{RH}{100}\right)
$$

This is the conventional air-temperature-based VPD calculation used by many environmental controllers and online calculators.

### Why temperature and relative humidity must be considered together

Relative humidity alone does not describe atmospheric drying demand.

For example, two environments can have the same relative humidity but different VPD values because their temperatures differ.

At approximately 25°C (77°F):

| Relative humidity | Approximate air VPD |
|---:|---:|
| 80% | 0.63 kPa |
| 65% | 1.11 kPa |
| 60% | 1.27 kPa |

At 60% relative humidity:

| Air temperature | Approximate air VPD |
|---:|---:|
| 20°C (68°F) | 0.94 kPa |
| 25°C (77°F) | 1.27 kPa |
| 30°C (86°F) | 1.70 kPa |

These examples illustrate why temperature and humidity should be interpreted together. The same relative humidity can correspond to substantially different atmospheric vapor pressure deficits.

They do not establish which condition is best for a particular plant.

## Air VPD and leaf-to-air VPD are not the same measurement

One of the most important distinctions in VPD discussions is whether the calculation uses air temperature or leaf temperature.

These approaches describe related but different environmental relationships.

### Air VPD

Air VPD uses air temperature and relative humidity:

$$
VPD_{air}=e_s(T_{air})-e_a
$$

It describes the vapor pressure deficit of the surrounding air.

This is the calculation commonly used by environmental controllers that measure temperature and relative humidity with a single sensor.

Air VPD is useful for describing the room or canopy environment. However, it does not account for differences between air temperature and leaf temperature.

### Leaf-to-air VPD

Leaf-to-air VPD uses leaf temperature to calculate saturation vapor pressure while retaining actual vapor pressure from the surrounding air:

$$
VPD_{leaf}=e_s(T_{leaf})-e_a
$$

Where:

- \(T_{leaf}\) is leaf temperature.
- \(e_a\) is actual vapor pressure calculated from surrounding air temperature and relative humidity.

This calculation assumes that water vapor within the leaf's intercellular air spaces is approximately saturated at the leaf temperature. It estimates the vapor pressure gradient between those internal air spaces and the surrounding air.

It does not directly measure transpiration, nor does it measure actual vapor pressure at the external leaf surface.

### Why leaf temperature changes the result

Leaf temperature can differ from air temperature because of radiation, evaporative cooling, airflow, leaf orientation, and other factors.

Under strong lighting, a leaf may become warmer than the surrounding air. Under conditions where evaporative cooling is substantial, a leaf may be cooler.

The direction and magnitude of the difference depend on the environment and plant response.

Consider an illustrative example:

- Air temperature: 25°C
- Relative humidity: 60%
- Actual vapor pressure: approximately 1.90 kPa
- Air saturation vapor pressure: approximately 3.17 kPa
- Air VPD: approximately 1.27 kPa

If the measured leaf temperature were 23°C, saturation vapor pressure at the leaf would be approximately 2.81 kPa. The resulting leaf-to-air VPD would be approximately 0.91 kPa.

If the measured leaf temperature were 27°C, saturation vapor pressure would be approximately 3.57 kPa. Leaf-to-air VPD would be approximately 1.67 kPa.

The surrounding air conditions are identical in both examples. The calculated leaf-to-air VPD differs because leaf temperature differs.

### Why a fixed leaf-temperature offset is not a reliable substitute

Some cultivation charts and calculators estimate leaf temperature by applying a fixed offset to air temperature.

This can be convenient, but it introduces an assumption.

There is no universally valid temperature difference between cannabis leaves and surrounding air. The difference can change with lighting intensity, spectrum, airflow, humidity, plant water status, canopy position, and other conditions.

A fixed offset may be useful as an explicitly identified estimate, but it should not be presented as a measured leaf temperature.

A sound measurement system should distinguish among:

- Air VPD calculated from measured air temperature and relative humidity.
- Leaf-to-air VPD calculated using measured leaf temperature.
- Estimated leaf-to-air VPD calculated using an assumed or estimated leaf temperature.

These values should not be mixed without identifying the method.

## Where did common cannabis VPD target ranges come from?

Common cannabis VPD charts recommend approximate ranges of 0.5–0.8 kPa during propagation, 0.8–1.2 kPa during vegetative growth, and 1.0–1.5 kPa during flowering.

Similar values appear in commercial technical guidance, engineering publications, industry best-practice resources, and scientific literature.

Their repeated appearance should not be mistaken for independent experimental validation. The sources differ in purpose, methodology, and even in what they mean by VPD. Some describe leaf-to-air VPD using leaf temperature and room humidity; others calculate air VPD from air temperature and relative humidity. Those measurements are related, but they are not interchangeable.

### What the published ranges actually represent

| Source | Propagation / clone | Vegetative | Flowering | Method and evidence type |
|---|---:|---:|---:|---|
| Thrive Agritech (2020) | 0.5–0.8 | 0.8–1.2 | 1.0–1.5 | Commercial technical guidance emphasizing leaf-surface temperature alongside room relative humidity. |
| Resource Innovation Institute (2021) | 0–0.2 | 0.8–1.1 | 1.0–1.5 | Industry best-practice guidance. Explicitly defines VPD using room relative humidity and measured leaf temperature, assuming saturated conditions within the leaf. |
| Corredor-Perilla et al. (2025), discussion | 0.5–1.0 | 0.7–1.2 | 1.0–1.5 | Ranges cited from earlier cultivation literature, not ranges established by the study's experimental treatments. |

*Values are in kPa. These sources do not establish a common, experimentally validated set of cannabis VPD optima.*

The distinction between air VPD and leaf-to-air VPD matters when interpreting these recommendations. Thrive Agritech emphasizes that leaf temperature can differ from ambient air temperature, particularly when comparing lighting technologies. Its guidance asks growers to consider leaf-surface temperature and room humidity when assessing VPD.

The Resource Innovation Institute (RII) guide is explicit about the calculation: it describes the difference between saturation vapor pressure at leaf temperature and actual vapor pressure of the surrounding air. RII also cautions that no single target is appropriate for every cultivar, environment, or cultivation method.

The RII propagation range is notably lower than the propagation range in the Thrive guide. That difference is another reason not to combine the figures into one supposedly authoritative chart. The calculation convention, source assumptions, and intended operating context need to be considered before comparing values.

Corredor-Perilla et al. (2025) requires a different qualification. The stage-specific ranges in its discussion are references to existing cultivation guidance; they were not derived from a controlled comparison of plants grown across those VPD ranges. The study itself examined contrasting canopy-humidity conditions in one CBD-dominant genotype. It calculated VPD from environmental measurements and estimated leaf VPD using an assumed leaf-to-air temperature difference. Its findings provide useful cannabis-specific evidence about humidity conditions and plant development, but they do not validate the cited stage-specific ranges as VPD optima.

### Cannabis monitoring studies are not the same as target-validation experiments

Other cannabis studies provide additional context without establishing universal targets.

Galindo et al. (2023), for example, monitored environmental conditions around greenhouse-grown mother plants in the Colombian Andes. The authors classified 0.8–1.4 kPa as an optimal operating band and reported how often the monitored environment fell within it.

This was an environmental monitoring study, not a controlled experiment demonstrating that the band maximized growth, yield, or plant health.

Vernon et al. (2023) reviewed greenhouse technologies and practices used in commercial cannabis production. Their discussion illustrates how temperature, relative humidity, and VPD recommendations circulate through cultivation and engineering literature. As a review, it is useful for understanding the guidance available to growers, but it does not independently establish physiological optima.

### How growers should interpret these ranges

The practical conclusion is not that these ranges are useless. They can provide starting points for environmental management and help growers describe the conditions they are observing.

But a target copied from a chart should not be treated as a biological requirement.

Its meaning depends on:

- The calculation method.
- Whether leaf temperature was measured or assumed.
- The cultivar and developmental stage.
- Lighting and airflow conditions.
- Root-zone water availability.
- The plant's observed response over time.

A useful VPD reference should identify what temperatures and humidity measurements were used, whether the value represents air VPD or leaf-to-air VPD, and what kind of evidence supports the recommendation.

Without that information, two charts displaying the same unit may still be describing different measurements.

## What cannabis research tells us about VPD and plant physiology

Cannabis-specific research provides useful information about environmental responses, photosynthesis, water use, and plant development. However, not every study that reports temperature, humidity, or transpiration directly tests VPD.

The distinction between a measured environmental variable and an experimentally manipulated variable is essential.

### VPD and stomatal behavior

Stomata are small adjustable pores on leaf surfaces. They regulate gas exchange, allowing carbon dioxide to enter while water vapor exits.

As atmospheric vapor pressure deficit increases, many plant species respond by reducing stomatal conductance. This response can limit water loss, but it can also restrict carbon dioxide uptake.

Grossiord et al. (2020) reviewed plant responses to rising VPD across a broad range of species. The review describes a general pattern in which transpiration often increases as VPD rises, but may eventually plateau or decline as stomatal regulation limits water loss.

The magnitude and shape of this response vary among species and conditions.

This broader plant-physiology research provides a useful framework for understanding why VPD matters. It should not be interpreted as proof that every cannabis cultivar responds identically or follows the same thresholds.

### What cannabis studies have measured

Several cannabis studies provide relevant physiological context.

Chandra et al. (2008) investigated photosynthetic responses to photosynthetic photon flux density, temperature, and carbon dioxide. Relative humidity was maintained within a controlled range while temperature changed. Because saturation vapor pressure changes with temperature, VPD also changed alongside temperature. The study was not designed to isolate VPD as an independent treatment.

Chandra et al. (2011) examined photosynthetic responses to elevated carbon dioxide in different cannabis varieties. The study reported changes in photosynthesis, stomatal conductance, and transpiration under elevated CO₂. These findings demonstrate that plant gas exchange depends on interacting environmental conditions and genotype. They do not establish VPD targets.

A separate Chandra et al. (2011) study examined temperature responses of photosynthesis in drug- and fiber-type cannabis varieties. Responses differed among varieties, reinforcing the importance of genotype when interpreting environmental recommendations.

Murovec et al. (2022) reported controlled leaf VPD conditions during gas-exchange measurements in high-CBD breeding populations. These conditions are useful methodological context for understanding how leaf-level measurements are conducted. They should not be interpreted as an experimentally established cultivation optimum.

Rodriguez-Morrison et al. (2021) investigated how increasing light levels affected cannabis yield, potency, and leaf photosynthesis in an indoor environment. The study was primarily a light-response experiment, not a VPD experiment. It is nevertheless relevant because lighting influences leaf energy balance and can affect the relationship between air and leaf temperature.

### Cannabis humidity research

Corredor-Perilla et al. (2025) examined the effects of contrasting canopy relative-humidity conditions on cannabis development and cannabinoid concentrations.

The study used one CBD-dominant genotype, *Cherry Berry*, and compared contrasting canopy-humidity conditions. The researchers reported differences in flowering development, biomass, and cannabinoid concentrations between treatments.

The study is useful because it provides cannabis-specific evidence that humidity conditions can be associated with meaningful changes in plant development and composition.

However, humidity was not independently manipulated while every other environmental influence was held constant. VPD was calculated from environmental measurements, and leaf VPD was estimated using an assumed leaf-to-air temperature difference.

Consequently, the results do not establish a particular VPD threshold as the cause of the observed differences. They also do not establish universal humidity or VPD targets for cannabis.

### Hemp research and water-stress responses

Research involving industrial hemp can provide additional information about *Cannabis sativa* physiology, but hemp findings should not automatically be generalized to all indoor cannabis production.

Sheldon et al. (2021) investigated drought-tolerance traits among hemp cultivars under controlled and field conditions. Their controlled-environment work examined sensitivity to VPD and reported differences in response among cultivars.

The reported VPD sensitivity thresholds provide evidence that hemp genotypes can differ in their response to atmospheric demand. They are not universal thresholds for indoor cannabis cultivars or proof of optimal operating ranges.

Duong et al. (2023) investigated hydric responses in two industrial hemp varieties under induced water stress. The researchers measured environmental and physiological variables, including VPD calculated from air temperature and dew point.

Their observations included reductions in stomatal conductance during periods of higher VPD. However, VPD was not independently manipulated as the primary experimental treatment. Light conditions and water availability also influenced the observed responses.

This study is useful for understanding interactions among atmospheric conditions and plant water status. It should not be presented as a controlled determination of a cannabis VPD threshold.

### Root-zone water availability is a separate but connected variable

Massuela et al. (2026) investigated moderate and severe water deficit in indoor cannabis cultivation. The researchers found that moderate water limitation reduced water use without a significant reduction in biomass or CBD yield under the tested conditions, while more severe drought impaired performance. Responses also differed between genotypes.

This study concerns root-zone water availability, not an experimental manipulation of atmospheric VPD.

Its relevance is that plant water status cannot be understood from atmospheric conditions alone. A plant experiencing high atmospheric demand may respond differently depending on substrate moisture, root function, irrigation history, and cultivar.

### What the research supports—and what it does not

Taken together, the literature supports several conclusions:

- VPD is a meaningful environmental variable associated with atmospheric demand for water vapor.
- Stomatal conductance and transpiration respond to environmental conditions, including VPD.
- Cannabis and hemp genotypes can differ in physiological responses.
- Temperature, light, humidity, carbon dioxide, and root-zone water availability interact.
- Cannabis-specific research has not yet established universal, experimentally validated VPD targets for each developmental stage.

The literature does not justify treating a single VPD number as a direct measurement of plant performance or as a universal prescription.

## VPD does not operate independently of other environmental conditions

VPD is one component of the plant environment. Its interpretation becomes unreliable when separated from the conditions that influence leaf energy balance, gas exchange, and water availability.

### Light and radiation

Lighting affects photosynthesis, leaf energy balance, and leaf temperature.

Increasing light intensity can increase the energy absorbed by leaves. Depending on the environment, this may raise leaf temperature and change the difference between air VPD and leaf-to-air VPD.

Light also influences stomatal behavior and photosynthetic demand for carbon dioxide.

A VPD value therefore cannot be interpreted independently of lighting conditions. Two plants experiencing the same air VPD under very different light levels may not have equivalent physiological conditions.

### Air temperature

Air temperature affects saturation vapor pressure directly. It also influences plant metabolism, enzyme activity, respiration, and the physical processes involved in heat exchange.

A temperature change can alter VPD even when relative humidity remains constant.

Temperature is therefore not simply another number to adjust until a preferred VPD appears. It is an independent environmental variable with its own effects on plant function.

### Air movement and boundary layers

A thin layer of relatively still air forms near leaf surfaces. This is commonly called the boundary layer.

Air movement influences the thickness and characteristics of this layer and affects heat and water-vapor exchange between the leaf and surrounding air.

Changes in airflow can therefore affect leaf temperature and transpiration without necessarily producing a corresponding change in a room-level temperature and humidity reading.

This is another reason canopy measurements and representative leaf-temperature measurements matter.

### Carbon dioxide

Carbon dioxide concentration influences photosynthesis and stomatal behavior.

Research by Chandra et al. (2011) demonstrated that elevated CO₂ can alter photosynthetic activity, stomatal conductance, and transpiration in cannabis.

A change in CO₂ concentration can therefore affect plant gas exchange even when temperature, relative humidity, and calculated VPD remain similar.

### Root-zone water availability

Atmospheric demand and root-zone water supply are related but distinct.

A plant's ability to sustain transpiration depends partly on water availability in the substrate, root health, hydraulic transport, and irrigation history.

If water uptake cannot keep pace with demand, the plant may reduce stomatal conductance and alter transpiration.

A VPD reading cannot reveal whether the root zone is adequately hydrated or whether the plant can meet atmospheric demand.

### Cultivar and developmental stage

Different cannabis genotypes may vary in morphology, stomatal behavior, leaf characteristics, and responses to environmental stress.

Developmental stage can also change plant size, canopy structure, leaf area, and water demand.

This makes it difficult to justify a single VPD target for every cultivar and growth stage without direct experimental evidence.

Stage-specific recommendations may be useful as operational starting points, but they should not be mistaken for fixed physiological requirements.

## Measurement methodology: the quality of the number matters

A VPD calculation is only as reliable as the temperature and humidity measurements used to produce it. A controller can display several decimal places while reporting conditions that do not accurately represent the plant environment. Measurement quality therefore matters as much as the equation.

Both et al. (2015) provide guidance for measuring and reporting environmental conditions in greenhouse experiments, emphasizing representative measurements and sufficient methodological detail for comparison and reproducibility. ASHRAE's guidance for environmental control in plant environments likewise recommends representative sensor placement, protection from local influences, and periodic calibration or adjustment.

### Measure conditions where the plants experience them

Air temperature and relative humidity should be measured near the plant canopy, in locations representative of the growing area. A sensor mounted against a wall, positioned directly beneath a light, or exposed to radiant heat may report conditions that differ from those experienced by the leaves.

Sensors should be shielded from direct radiation while allowing sufficient airflow around the sensing elements. In larger rooms, multiple measurement locations may be necessary because temperature and humidity can vary across the canopy and between different areas of the growing space.

The measurement location should remain consistent when comparing readings over time. Moving a sensor can create an apparent environmental change that is actually a change in measurement position.

### Understand sensor accuracy and calibration

Temperature and relative-humidity sensors have limitations. Their stated accuracy, operating range, response time, and susceptibility to drift all affect the reliability of calculated VPD.

A useful measurement record identifies the sensor model, manufacturer, stated accuracy, location, and calibration or verification history. Periodically comparing operational sensors with a trusted reference can help identify drift or disagreement. Calibration should follow the manufacturer's recommendations, and the date and method should be documented.

This is particularly important when comparing measurements from different devices. Two sensors displaying the same temperature or relative humidity are not necessarily measuring those conditions with the same accuracy.

Because VPD is calculated from both temperature and relative humidity, errors in either input affect the result. A small measurement error may be especially consequential when comparing conditions near a narrow operating range.

### Measure leaf temperature deliberately

Leaf temperature is needed to calculate leaf-to-air VPD. It should not be assumed to equal air temperature.

Infrared thermometers and thermal cameras offer non-contact ways to estimate leaf-surface temperature, but the result depends on the instrument and measurement technique. Relevant factors include:

- **Emissivity:** the surface property used by the instrument to estimate temperature from emitted infrared radiation.
- **Distance and spot size:** the measurement area must be small enough to capture the leaf rather than averaging the leaf with its surroundings.
- **Viewing angle:** oblique measurements can affect apparent emissivity and temperature estimates.
- **Background radiation and reflected energy:** surrounding surfaces and environmental conditions can influence infrared measurements.
- **Instrument accuracy:** the manufacturer's stated accuracy does not eliminate errors caused by measurement technique or environmental conditions.

Playà-Montmany and Tattersall (2021) demonstrated that distance, spot size, and viewing angle can produce meaningful errors in infrared temperature measurements.

Muller et al. (2021) developed a specialized dual-reference method for high-precision leaf-temperature measurements under field conditions. Their method uses two reference plates to account for background radiation and systematic camera offset. It demonstrated high precision under the study's specific research conditions; it is not a routine requirement for growers and should not be confused with the accuracy of an ordinary handheld infrared thermometer.

For practical cultivation monitoring, use a consistent measurement method, measure comparable leaves under comparable conditions, and record the instrument and relevant settings. Avoid treating a single leaf-temperature reading as representative of an entire canopy.

### Distinguish sampling, averaging, and recording intervals

Environmental conditions change over time. A controller may sample a sensor frequently but record only periodic averages. Those are different operations and should not be confused.

A useful monitoring record distinguishes:

- **Sampling interval:** how frequently the sensor is read.
- **Averaging interval:** the period over which readings are combined into an average.
- **Recording interval:** how frequently values are saved or transmitted.
- **Reporting interval:** the period used to summarize or display the data.

There is no single logging interval that is appropriate for every cultivation environment or research question. Rapid environmental changes may require more frequent sampling than relatively stable conditions. The important point is to choose intervals appropriate to the changes being monitored and preserve enough information to interpret those changes later.

For research and meaningful comparisons, document the intervals and any filtering, averaging, or data-processing methods. A series of hourly averages, for example, cannot reveal every short-lived excursion that occurred within each hour.

### Verify measurements rather than trusting the display

A displayed value is not independent confirmation that the environment is being measured correctly. Where practical, compare the control system's readings with an independent, appropriately positioned reference instrument.

Investigate persistent disagreement rather than automatically assuming one device is correct. Check sensor placement, shielding, calibration status, response time, and exposure to local heat or moisture sources.

For leaf-temperature measurements, repeat readings across representative leaves and conditions. Record enough context to distinguish a genuine environmental pattern from an isolated measurement or instrument error.

The objective is not to collect the largest possible volume of data. It is to collect measurements that are sufficiently accurate, representative, and well documented to support sound interpretation.

## Interpreting VPD without overstating what it tells us

VPD is an environmental measurement, not a direct measurement of plant performance.

A useful interpretation process separates what was measured from what can reasonably be inferred.

### What a VPD value can tell us

When calculated from reliable measurements, VPD describes the vapor pressure deficit between a reference temperature and the actual water-vapor pressure of the surrounding air.

Depending on the calculation method, it can describe:

- The vapor pressure deficit of the surrounding air.
- The estimated vapor pressure gradient between a leaf's internal air spaces and the surrounding air.

These values help characterize environmental conditions and compare measurements over time, provided the calculation method remains consistent.

### What a VPD value cannot tell us by itself

VPD alone cannot establish:

- Whether a plant is transpiring at an optimal rate.
- Whether stomata are open or closed.
- Whether the root zone contains adequate available water.
- Whether the plant is experiencing heat, light, nutrient, or other stress.
- Whether photosynthesis is proceeding efficiently.
- Whether growth, yield, or cannabinoid production will increase.
- Whether a particular environmental condition is appropriate for every cultivar.

Those questions require additional observations and measurements.

### Interpret trends rather than isolated readings

A single reading may describe a temporary condition. Trends provide more useful context.

For example, a grower may observe that air VPD increases during the lighting period as temperature rises. If leaf temperature changes differently from air temperature, leaf-to-air VPD may follow a different pattern.

A useful record should preserve enough context to determine whether changes are associated with lighting, irrigation, environmental control, or other events.

The interpretation should also account for sensor location and measurement quality. A sudden change in a reading may represent a real environmental event, a sensor disturbance, or a change in the measurement setup.

### Separate observations, interpretations, and recommendations

A disciplined monitoring process distinguishes three things:

**Observation:** The measured air temperature was 25°C and relative humidity was 60%, producing an air VPD of approximately 1.27 kPa.

**Interpretation:** The calculated air VPD increased compared with the previous measurement period. Air temperature also increased.

**Recommendation:** Investigate whether the temperature change was expected and whether the canopy environment remains within the intended operating conditions.

The recommendation should not jump directly from a VPD value to an assumed plant response.

This distinction is important for both individual growers and cultivation software. A system should communicate what it measured, what it inferred, and how confident it is in that inference.

## What we still need to find out

Despite increasing interest in cannabis environmental research, substantial gaps remain.

### Controlled VPD experiments across cultivars

More controlled studies are needed to evaluate cannabis responses across defined air and leaf-to-air VPD treatments.

Experiments should include multiple genotypes and clearly document whether VPD was manipulated independently of temperature, humidity, or other environmental variables.

This would help distinguish cultivar-specific responses from general patterns and determine whether stage-specific ranges have measurable physiological support.

### Developmental-stage differences

Common charts assign different target ranges to propagation, vegetative growth, and flowering.

The biological basis for these distinctions needs stronger experimental evaluation. Studies should examine whether different developmental stages have distinct response curves and whether those differences remain consistent across cultivars and growing systems.

### Leaf temperature and canopy variation

More research is needed on how leaf temperature varies within cannabis canopies under different lighting, airflow, and irrigation conditions.

A single leaf or sensor location may not represent the entire canopy. Better characterization of spatial variation would improve both research methods and practical environmental monitoring.

### Interactions among VPD, light, CO₂, and water availability

VPD does not act independently.

Future studies should examine interactions among atmospheric demand, photosynthetic photon flux density, carbon dioxide concentration, root-zone water availability, and temperature.

A factorial experimental design could help identify which variables drive observed responses and whether certain combinations produce different outcomes from any individual variable alone.

### Production outcomes

More research should connect environmental measurements to meaningful production outcomes.

These may include:

- Biomass accumulation.
- Flower yield.
- Cannabinoid and terpene composition.
- Water-use efficiency.
- Photosynthetic performance.
- Plant stress indicators.
- Crop consistency and quality.

Environmental targets are more useful when their relationship to measurable outcomes is established rather than inferred from convention.

### Better reporting and reproducibility

Research findings are difficult to compare when studies use different calculation methods, sensor locations, averaging periods, or environmental controls.

Future publications should clearly report:

- Air temperature and relative humidity.
- Whether air VPD or leaf-to-air VPD was calculated.
- Whether leaf temperature was measured or estimated.
- Sensor specifications and placement.
- Sampling, averaging, and recording intervals.
- Lighting conditions and CO₂ concentration.
- Root-zone water-management conditions.
- Cultivar and developmental stage.
- Experimental design and statistical limitations.

Without these details, apparently similar VPD results may not be directly comparable.

## Building better evidence: an opportunity for growers and researchers

Research institutions are not the only organizations capable of contributing useful observations. Commercial growers and independent researchers can help improve the evidence base when measurements are collected systematically and reported transparently.

The distinction is between collecting data and producing evidence.

A collection of environmental readings without context may be difficult to interpret. A documented observation that includes measurement methods, plant characteristics, environmental conditions, and production outcomes can be much more useful.

### What a useful cultivation record should include

A meaningful VPD record should preserve:

**Environmental measurements**

- Air temperature.
- Relative humidity.
- Calculated air VPD.
- Leaf temperature, when measured.
- Calculated leaf-to-air VPD, when available.

**Measurement information**

- Sensor manufacturer and model.
- Sensor accuracy and calibration information.
- Sensor location and height.
- Leaf-temperature instrument and measurement method.
- Sampling and recording intervals.

**Growing conditions**

- Cultivar or genotype.
- Developmental stage.
- Lighting intensity and schedule.
- CO₂ concentration, when controlled or measured.
- Air movement and environmental-control conditions.
- Irrigation and root-zone water-management information.

**Plant observations and outcomes**

- Visible stress or other notable observations.
- Growth measurements.
- Changes in plant condition.
- Harvest and quality measurements, where relevant.

The objective is to preserve the context needed to interpret a measurement later.

### Separate measured facts from estimates

A useful evidence system should identify whether a value was directly measured, calculated from measured inputs, estimated, or manually reported.

For example:

- Air VPD calculated from measured air temperature and relative humidity is a calculated value based on measured inputs.
- Leaf-to-air VPD calculated from measured leaf temperature is also a calculated value based on measured inputs.
- Leaf-to-air VPD calculated using an assumed leaf-temperature offset is an estimate.
- A grower's description of apparent plant stress is an observation, not a direct physiological measurement.

These categories should not be presented as interchangeable.

### Share limitations as well as results

Useful evidence includes uncertainty and limitations.

A report should disclose missing measurements, sensor limitations, changes in environmental control, and conditions that may have influenced the result.

Negative or inconclusive findings are valuable. They help identify where commonly accepted assumptions may not hold and where additional research is needed.

The goal should be reproducibility and cumulative learning rather than confirmation of a preferred target range.

## Conclusion: use VPD as a measurement, not a verdict

Vapor pressure deficit is a useful way to characterize atmospheric demand for water vapor. It provides more information than relative humidity alone and can help growers understand how temperature and moisture conditions change together.

But its usefulness depends on understanding what was actually measured.

Air VPD and leaf-to-air VPD are different calculations. Leaf temperature can differ from air temperature, and estimated leaf temperatures introduce assumptions. Sensor placement, calibration, measurement intervals, and environmental variation all influence the reliability of the result.

Cannabis-specific research provides meaningful information about humidity, temperature, photosynthesis, water stress, and cultivar differences. However, the available evidence does not establish universal VPD optima for every cultivar, developmental stage, or production environment.

Common cultivation charts can serve as starting references, but they should not be treated as experimentally proven biological requirements.

The most defensible approach is to measure environmental conditions accurately, preserve the method used to calculate VPD, observe plant responses, and interpret the results alongside other relevant measurements.

VPD can help describe the environment in which a plant is growing. It cannot, by itself, tell us how well that plant is growing.

Better measurement and better evidence—not another universal chart—are what will improve our understanding.

## References and further reading

### Cannabis-specific research

**Chandra, S., Lata, H., Khan, I. A., & ElSohly, M. A. (2008).** Photosynthetic response of *Cannabis sativa* L. to variations in photosynthetic photon flux densities, temperature and CO₂ conditions. *Physiology and Molecular Biology of Plants, 14*(4), 299–306. https://doi.org/10.1007/s12298-008-0027-x

**Chandra, S., Lata, H., Khan, I. A., & ElSohly, M. A. (2011).** Photosynthetic response of *Cannabis sativa* L., an important medicinal plant, to elevated levels of CO₂. *Physiology and Molecular Biology of Plants, 17*(3), 291–295. https://doi.org/10.1007/s12298-011-0066-6

**Chandra, S., Lata, H., Khan, I. A., & ElSohly, M. A. (2011).** Temperature response of photosynthesis in different drug and fiber varieties of *Cannabis sativa* L. *Physiology and Molecular Biology of Plants, 17*(3), 297–303. https://doi.org/10.1007/s12298-011-0068-4

**Corredor-Perilla, I. C., Kwon, T.-H., & Park, S.-H. (2025).** Elevated relative humidity significantly decreases cannabinoid concentrations while delaying flowering development in *Cannabis sativa* L. *Frontiers in Plant Science, 16*, 1678142. https://doi.org/10.3389/fpls.2025.1678142

**Duong, H., Pearson, B., Anderson, S., Berthold, E., & Kjelgren, R. (2023).** Variation in hydric response of two industrial hemp varieties (*Cannabis sativa*) to induced water stress. *Horticulturae, 9*(4), 431. https://doi.org/10.3390/horticulturae9040431

**Galindo, J. M., Uribe, P. A., & González, L. C. (2023).** Analysis of environmental monitoring in greenhouse for the cultivation of mother plants of *Cannabis sativa* in the Colombian Andes. *Acta Horticulturae, 1360*, 259–266. https://doi.org/10.17660/ActaHortic.2023.1360.33

**Massuela, D. C., Munz, S., Hartung, J., Pieters, A., Asch, F., & Graeff-Hönninger, S. (2026).** Less water, same buds: Moderate drought as a water-saving strategy for indoor cannabis. *Frontiers in Plant Science, 17*, 1930650. https://doi.org/10.3389/fpls.2026.1930650

**Murovec, J., Eržen, J. J., Flajšman, M., & Vodnik, D. (2022).** Analysis of morphological traits, cannabinoid profiles, THCAS gene sequences, and photosynthesis in wide and narrow leaflet high-cannabidiol breeding populations of medical cannabis. *Frontiers in Plant Science, 13*, 786161. https://doi.org/10.3389/fpls.2022.786161

**Rodriguez-Morrison, V., Llewellyn, D., & Zheng, Y. (2021).** Cannabis yield, potency, and leaf photosynthesis respond differently to increasing light levels in an indoor environment. *Frontiers in Plant Science, 12*, 646020. https://doi.org/10.3389/fpls.2021.646020

**Sheldon, K., Shekoofa, A., Walker, E., & Kelly, H. (2021).** Physiological screening for drought-tolerance traits among hemp (*Cannabis sativa* L.) cultivars in controlled environments and in field. *Journal of Crop Improvement, 35*(6), 816–831. https://doi.org/10.1080/15427528.2021.1883175

### Broader plant physiology and measurement

**Both, A.-J., Benjamin, L., Franklin, J., Holroyd, G., Incoll, L. D., Lefsrud, M. G., & Pitkin, G. (2015).** Guidelines for measuring and reporting environmental parameters for experiments in greenhouses. *Plant Methods, 11*, 43. https://doi.org/10.1186/s13007-015-0083-5

**Grossiord, C., Buckley, T. N., Cernusak, L. A., Novick, K. A., Poulter, B., Siegwolf, R. T. W., Sperry, J. S., & McDowell, N. G. (2020).** Plant responses to rising vapor pressure deficit. *New Phytologist, 226*(6), 1550–1566. https://doi.org/10.1111/nph.16485

**Muller, J. D., Rotenberg, E., Tatarinov, F., Vishnevetsky, I., Dingjan, T., Kribus, A., & Yakir, D. (2021).** 'Dual-reference' method for high-precision infrared measurement of leaf surface temperature under field conditions. *New Phytologist, 232*(6), 2535–2546. https://doi.org/10.1111/nph.17720

**Playà-Montmany, N., & Tattersall, G. J. (2021).** Spot size, distance and emissivity errors in field applications of infrared thermography. *Methods in Ecology and Evolution, 12*(5), 828–840. https://doi.org/10.1111/2041-210X.13563

### Technical and industry guidance

**Allen, R. G., Pereira, L. S., Raes, D., & Smith, M. (1998).** *Crop Evapotranspiration: Guidelines for Computing Crop Water Requirements.* FAO Irrigation and Drainage Paper 56. Food and Agriculture Organization of the United Nations. Annex 3, Equation 3-8. https://www.fao.org/4/x0490e/x0490e0k.htm

**ASHRAE. (2023).** *ASHRAE Handbook—HVAC Applications.* Chapter 25: Environmental Control for Animals and Plants. American Society of Heating, Refrigerating and Air-Conditioning Engineers.

**Breit, L., Leavitt, M., & Boyd, A. (2019).** Understanding VPD and transpiration rates for cannabis cultivation operations. *Cannabis Science and Technology, 2*(2), 52–61. https://www.cannabissciencetech.com/view/understanding-vpd-and-transpiration-rates-cannabis-cultivation-operations

**Schimelpfenig, G. (2021).** *Automation & Controls for Cannabis Cultivation & Controlled Environment Agriculture Operations.* Resource Innovation Institute, Resource Efficiency Best Practices Series. https://resourceinnovation.org/wp-content/uploads/2021/09/RII-Controls-BPG.pdf

**Thrive Agritech. (2020).** *Horticulture Lighting Technical Brief.* https://cdn.sanity.io/files/fkzf7pm9/production/cf49a985b4758396117759c0d6985e650d496cf1.pdf

**Vernon, M., Kouzani, A. Z., Webb, L. D., & Adams, S. D. (2023).** A survey of modern greenhouse technologies and practices for commercial cannabis cultivation. *IEEE Access, 11*, 62077–62090. https://doi.org/10.1109/ACCESS.2023.3285242
