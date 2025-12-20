import fs from "fs";
import path from "path";
import OpenAI from "openai";
import { OPENAI_API_KEY, MODEL_NAME } from "./config.js";
import { validateOutput } from "./validateOutput.js";

const client = new OpenAI({
  apiKey: OPENAI_API_KEY
});

const systemPrompt = fs.readFileSync(
  path.resolve("prompts/system-prompt.md"),
  "utf-8"
);

const userPromptTemplate = fs.readFileSync(
  path.resolve("prompts/user-prompt.md"),
  "utf-8"
);

export async function generateTestCases(userStory) {
  const userPrompt = userPromptTemplate.replace(
    "{{USER_STORY}}",
    userStory
  );

  const response = await client.chat.completions.create({
    model: MODEL_NAME,
    temperature: 0.2,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt }
    ]
  });

  const rawOutput = response.choices[0].message.content;

  let parsedOutput;
  try {
    parsedOutput = JSON.parse(rawOutput);
  } catch (err) {
    throw new Error("AI output is not valid JSON");
  }

  validateOutput(parsedOutput);

  return parsedOutput;
}

/* CLI execution */
if (process.argv[2]) {
  const userStory = fs.readFileSync(process.argv[2], "utf-8");

  generateTestCases(userStory)
    .then(result => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch(err => {
      console.error("ERROR:", err.message);
    });
}
