import { openai } from "@ai-sdk/openai";
import 'dotenv/config';
import { generateText, ModelMessage, stepCountIs, streamText, tool } from "ai";
import { getWeather } from "./tools/getWeather";
import { ChatAgent } from "../../chat";

const model = openai('gpt-4o-mini');

const systemPrompt = `
You are a helpful weather assistant.
When asked about weather, you MUST:
1. Use the getWeather tool to get current conditions
2. ALWAYS respond with a friendly message describing the weather
3. Include the temperature and location in your response

Example: "The weather in Tokyo is 25°C and sunny! It's a beautiful day."
`

export const weatherAgent: ChatAgent = {
    name: "Weather Assistant",
    description: "A helpful assistant that provides weather information for any location",

    execute: async (prompt: string, messages: ModelMessage[]) => {
        const { text } = await generateText({
            model,
            system: systemPrompt,
            messages,
            tools: {
                getWeather,
            },
            stopWhen: stepCountIs(5)
        });

        return text;
    }
};

