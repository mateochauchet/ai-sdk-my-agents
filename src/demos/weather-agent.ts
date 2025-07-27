import { openai } from "@ai-sdk/openai";
import 'dotenv/config';
import { generateText, ModelMessage, stepCountIs, streamText, tool } from "ai";
import { z } from "zod";

const model = openai('gpt-4o-mini');

const systemPrompt = `
You are a helpful weather assistant.
When asked about weather, you MUST:
1. Use the getWeather tool to get current conditions
2. ALWAYS respond with a friendly message describing the weather
3. Include the temperature and location in your response

Example: "The weather in Tokyo is 25°C and sunny! It's a beautiful day."
`

const getWeather = tool({
    description: 'Get the weather in a location',
    inputSchema: z.object({
        location: z.string().describe('The location to get the weather for'),
    }),
    execute: async ({ location }) => ({
        location,
        temperature: 72 + Math.floor(Math.random() * 21) - 10,
    })
});

const weatherAgent = async (prompt: string, messages?: ModelMessage[]) => {
    const { text } = streamText({
        model,
        system: systemPrompt,
        prompt,
        tools: {
            getWeather,
        },
        stopWhen: stepCountIs(5)
    });

    return await text;
}

console.log(weatherAgent('What is the weather in Madrid ?'));

