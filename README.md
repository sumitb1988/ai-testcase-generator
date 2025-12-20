# AI Test Case Generator (QA-First Prompt Engineering)

This project demonstrates how Large Language Models can be used **reliably** in QA workflows by applying **testing discipline to prompt engineering**.

## Problem Statement
Generic AI tools generate inconsistent and unstructured test cases, making them unsuitable for production QA workflows.

## Solution
This tool converts user stories into:
- Functional test cases
- BDD (Gherkin) scenarios
- Negative and boundary cases

Reliability is enforced using:
- Role-based system prompts
- Strict JSON output schema
- QA-style validation logic
- Prompt versioning and regression checks

## Key Concepts Demonstrated
- Prompt engineering using QA principles
- AI output validation and failure detection
- Deterministic response enforcement
- Prompt versioning and evaluation

## How It Works
1. User story is provided as input
2. Structured prompts are sent to the LLM
3. AI response is parsed and validated
4. Invalid or low-quality output is rejected


## Prompt Versioning
- v1: Baseline prompt capable of generating structured test cases
- v2: Enhanced prompt based on observed failures (vague steps, missing preconditions, inconsistent structure)

## Example Usage
```bash
node src/generateTestCases.js samples/input-user-story.txt


