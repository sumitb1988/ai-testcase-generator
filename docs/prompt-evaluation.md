# Prompt Evaluation Strategy

This project treats prompts as testable artifacts.

## Evaluation Criteria
Each AI response is evaluated against the following:

1. Structural Validity
   - Valid JSON
   - Matches required schema

2. Completeness
   - Functional test cases present
   - BDD scenarios present
   - Negative cases present

3. QA Quality
   - Clear preconditions
   - Actionable test steps
   - Deterministic expected results

4. Failure Handling
   - Graceful failure on malformed output
   - Explicit error reporting

## Regression Strategy
- Prompt changes are versioned
- Outputs are compared before and after changes
- Any schema or quality regression is treated as a failure
