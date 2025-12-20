export function validateOutput(output) {
  const requiredTopLevelKeys = [
    "functional_test_cases",
    "bdd_scenarios",
    "negative_cases"
  ];

  for (const key of requiredTopLevelKeys) {
    if (!output[key]) {
      throw new Error(`Missing required key: ${key}`);
    }
  }

  output.functional_test_cases.forEach((tc, index) => {
    if (!tc.scenario || !tc.steps || !tc.expected_result) {
      throw new Error(`Invalid functional test case at index ${index}`);
    }
  });

  output.bdd_scenarios.forEach((bdd, index) => {
    if (!bdd.given || !bdd.when || !bdd.then) {
      throw new Error(`Invalid BDD scenario at index ${index}`);
    }
  });

  output.negative_cases.forEach((neg, index) => {
    if (!neg.scenario || !neg.expected_result) {
      throw new Error(`Invalid negative case at index ${index}`);
    }
  });
  
  tc.steps.forEach(step => {
	  if (step.toLowerCase().includes("details")) {
		throw new Error(
		  `Vague test step detected in test case ${tc.id}`
		);
	  }
	});

  return true;
}
