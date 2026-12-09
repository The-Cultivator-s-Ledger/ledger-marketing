# Calculator and Tool Standard

**Version:** 1.0  
**Status:** Approved  
**Owner:** The Cultivator's Ledger

## 1. Purpose

The Cultivator's Ledger develops calculators and technical tools to help growers understand, measure, evaluate, and manage cultivation.

Our tools should make technically sound information more accessible and useful. They should produce results that users can understand, evaluate, and apply appropriately.

This standard establishes the requirements for the design, calculation methods, validation, documentation, and maintenance of those tools.

## 2. Accuracy and technical integrity

Calculations must be based on technically appropriate formulas, methods, and assumptions.

- Use established equations and methods where available.
- Verify formulas against credible technical references.
- Distinguish established methods from experimental or proprietary approaches.
- Do not introduce arbitrary constants, defaults, or correction factors without justification.
- Do not imply that a calculation is more accurate than its inputs and underlying method allow.
- Investigate discrepancies rather than adjusting results simply to match expected values.

Where multiple calculation methods exist, identify the method being used and explain meaningful differences.

## 3. Inputs and assumptions

Users should understand what information a tool requires and why it matters.

For each input:

- Provide a clear name and description.
- Identify the expected unit and acceptable range.
- Explain unfamiliar or easily misunderstood inputs.
- Identify whether the value is measured, estimated, selected, or automatically supplied.
- Make important assumptions visible.
- Explain how missing or invalid inputs are handled.

Defaults must have a defensible basis. Where a default is based on a practical convention rather than strong evidence, identify it as such.

Users should be able to distinguish their own measurements from values supplied by the tool.

Do not silently substitute, estimate, convert, or modify inputs in ways that materially affect the result.

## 4. Units and conversions

Units must be explicit and consistent throughout the tool.

- Identify units beside inputs and outputs.
- Use appropriate precision and rounding.
- Document conversion factors where relevant.
- Avoid ambiguous unit labels.
- Never silently interpret an ambiguous value.
- Ensure conversions preserve the underlying value within the precision supported by the method.

Where different unit systems are supported, users should be able to understand which units are being displayed and used.

Internally, calculations should use a consistent and documented unit convention where practical.

## 5. Calculation transparency

Users must have access to the methodology behind a calculation without being required to engage with it during ordinary use.

Supporting documentation should be clearly linked or otherwise readily accessible from the tool.

Where appropriate, methodology documentation should include:

- The formula or calculation method.
- Definitions of variables.
- The assumptions used.
- Relevant intermediate values or calculation steps.
- References and technical sources.
- An explanation of what the result represents.

The primary interface should prioritize usability and the information needed to operate the tool correctly. Detailed explanations should be available without unnecessarily interrupting the user's workflow.

Important assumptions that materially affect a result must still be communicated in the interface itself.

## 6. Results and interpretation

Tools must distinguish between a calculated result and an interpretation of that result.

A calculation may describe a physical relationship or estimate a quantity. It does not automatically establish what action a grower should take.

Where interpretation or recommendations are provided:

- Explain the basis for the interpretation.
- Identify relevant operating conditions.
- Distinguish established guidance from practical recommendations.
- Disclose uncertainty and limitations.
- Avoid presenting general ranges as universal targets.
- Explain when additional information is needed.

Results should be presented with appropriate precision. Excessive decimal places must not imply measurement accuracy that does not exist.

## 7. Validation and testing

Every published calculator or technical tool must be tested before release.

At a minimum, validation must include:

- Verification of formulas and calculation logic.
- Documented reference calculations using known or independently calculated values.
- Boundary and extreme-value testing.
- Missing, invalid, and ambiguous input handling.
- Unit conversion tests where applicable.
- Rounding and display checks.
- Tests for unexpected or physically impossible results.

Additional testing should reflect the tool's complexity, potential consequences of error, and intended use.

Where practical, reference cases should be documented so that results can be checked again after changes.

A tool must not be described as validated unless the relevant validation has actually been performed and documented.

## 8. Uncertainty and limitations

Every tool has limitations arising from its inputs, assumptions, measurement quality, and calculation method.

These should be communicated in proportion to their importance.

Identify relevant limitations such as:

- Instrument accuracy and calibration.
- Estimated rather than measured inputs.
- Simplified models.
- Environmental or operating conditions.
- Unmeasured variables.
- Known gaps in supporting research.
- Conditions outside the intended range of use.

Where uncertainty can materially affect a result, explain that uncertainty rather than presenting a single precise value without context.

If a tool cannot produce a meaningful result from the supplied information, it should communicate that limitation rather than manufacture an answer.

## 9. Interface and usability

Tools should be understandable without requiring users to study the underlying technical documentation first.

- Use clear labels and practical explanations.
- Organize inputs in a logical order.
- Show results prominently without hiding important context.
- Explain warnings and invalid inputs.
- Avoid unnecessary controls and visual distractions.
- Support common screen sizes and accessible interaction.
- Make important assumptions and calculation modes visible.
- Avoid requiring users to understand technical terminology that the interface can reasonably explain.

A simple interface must not conceal important technical complexity or remove information necessary for correct interpretation.

Supporting methodology should be available without dominating the primary experience. Returning users should be able to use a tool repeatedly without having to navigate explanations or disclosures they have already understood.

## 10. Recommendations and decision support

Where a tool provides recommendations, it must distinguish between calculation, interpretation, and suggested action.

Recommendations should be supported by documented reasoning and relevant evidence.

The tool should communicate:

- What information influenced the recommendation.
- What assumptions were made.
- What conditions could change the recommendation.
- What information is missing.
- Whether the recommendation is established guidance, an evidence-informed suggestion, or an experimental approach.

Tools should support informed decisions rather than imply that every cultivation situation has one universally correct answer.

Unless explicitly designed and authorized for a separate purpose, tools provide decision support and must not imply automated control of cultivation equipment or systems.

## 11. Documentation and references

Every substantive tool should have supporting documentation appropriate to its complexity.

Documentation should cover:

- Purpose and intended use.
- Intended users and prerequisites.
- Inputs and units.
- Calculation method and formulas.
- Assumptions and defaults.
- Output definitions and interpretation.
- Validation methods and reference cases.
- Known limitations.
- Relevant sources and further reading.

Documentation should be clearly linked or accessible from the tool without making it a prerequisite for ordinary use.

Changes to formulas, calculation methods, defaults, or interpretation must be reflected in the supporting documentation.

## 12. Maintenance and revision history

Tools should be treated as maintained technical resources rather than finished one-time publications.

When a change is made:

- Record meaningful changes to calculation logic.
- Revalidate affected functionality.
- Update references and documentation.
- Identify changes that may alter previously obtained results.
- Preserve meaningful version history.

If a calculation is found to be materially incorrect, assess the impact, correct it, and communicate the issue where users may have relied on previous results.

If a tool is no longer technically reliable or applicable, revise, replace, or withdraw it rather than continuing to present it as current.

## 13. Privacy and user data

Tools should collect and retain only the information necessary for their intended purpose.

Where information is stored, transmitted, or associated with a user:

- Explain what information is collected and why.
- Handle information according to the company's privacy and security requirements.
- Avoid collecting personal or cultivation data without a defined purpose.
- Do not imply that calculations are private or stored locally unless that is actually true.

A calculator that operates entirely in the user's browser should be distinguished from a tool that transmits or stores submitted information.

## 14. Publication requirements

Before release, confirm that:

- The tool has a clearly defined purpose and intended use.
- Inputs, units, and assumptions are understandable.
- Calculation methods and formulas have been verified.
- Defaults and estimates have a defensible basis.
- Results are appropriately labeled and interpreted.
- Relevant limitations and uncertainty are disclosed.
- Validation and reference cases are documented.
- The interface handles invalid and unexpected inputs appropriately.
- Supporting documentation and references are available.
- The tool has received appropriate technical and editorial review.
- Publication has been approved by the founder or authorized editor.

The depth of documentation and validation should reflect the complexity and potential consequences of the tool.

## 15. Maintaining this standard

This standard applies across the company's calculators and technical tools. Individual tools may require additional specifications based on their purpose, calculation methods, intended users, and potential risks.

Changes to this standard should improve technical reliability, transparency, and usability.

Our objective is not simply to make tools that produce answers. It is to make tools that help people understand the information behind those answers and use them responsibly.