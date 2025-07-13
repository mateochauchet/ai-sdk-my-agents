import { openai } from "@ai-sdk/openai";
import 'dotenv/config';
import { generateText, stepCountIs, streamText, tool } from "ai";
import { z } from "zod";

const model = openai('gpt-4o-mini');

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


const weatherAgent = async (prompt: string) => {
    const systemPrompt = `
    You are a helpful weather assistant.
    When asked about weather, you MUST:
    1. Use the getWeather tool to get current conditions
    2. ALWAYS respond with a friendly message describing the weather
    3. Include the temperature and location in your response
    
    Example: "The weather in Tokyo is 25°C and sunny! It's a beautiful day."
    `

    const { textStream, steps, reasoning } = await streamText({
        model,
        system: systemPrompt,
        prompt,
        tools: {
            getWeather,
        },
        stopWhen: stepCountIs(5)
    });

    // Log each step as it happens
    const allSteps = await steps;
    let stepCounter = 0;
    for (const step of allSteps) {
        stepCounter++;
        console.log(`\n🔄 Step ${stepCounter}:`);

        if (step.text) {
            console.log(`📝 Text: "${step.text}"`);
        }

        if (step.toolCalls && step.toolCalls.length > 0) {
            for (const toolCall of step.toolCalls) {
                console.log(`🛠️  Tool: ${toolCall.toolName}`);
                console.log(`📊 Args: ${JSON.stringify(toolCall.input)}`);
            }
        }

        if (step.toolResults && step.toolResults.length > 0) {
            for (const toolResult of step.toolResults) {
                console.log(`✅ Result: ${JSON.stringify(toolResult.output)}`);
            }
        }

        console.log(`⏱️  Usage: ${step.usage.totalTokens} tokens`);
        console.log(`🏁 Finish Reason: ${step.finishReason}`);
        console.log('---');
    }

    console.log('\n🤖 Agent Response:\n');
    for await (const chunk of textStream) {
        process.stdout.write(chunk);
    }
    console.log('\n');
}

async function main() {
    await weatherAgent('What is the weather in Tokyo?');
}

main().catch(console.error);
