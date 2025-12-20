# Failure Examples and Handling

## Case 1: Non-JSON Output
Problem:
- AI returns explanations or markdown

Handling:
- JSON parsing fails
- Script throws explicit error

## Case 2: Missing Required Sections
Problem:
- No negative test cases returned

Handling:
- Validation layer detects missing keys
- Output rejected

## Case 3: Vague Test Steps
Problem:
- Steps like "Enter details"

Handling:
- Identified as QA quality issue
- Prompt refined to enforce clarity
