export const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
export const MODEL_NAME = "gpt-4.1-mini";

if (!OPENAI_API_KEY) {
  throw new Error(
    "OPENAI_API_KEY is not set. Please set it as an environment variable."
  );
}
