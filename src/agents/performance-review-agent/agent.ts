import { openai } from "@ai-sdk/openai";
import 'dotenv/config';
import { generateText, ModelMessage, stepCountIs } from "ai";
import { systemPrompt } from "./system-prompt";
import { knowledgeMessages } from "./context";

const model = openai('gpt-4o-mini');

export const performanceReviewAgent = async (prompt: string, messages: ModelMessage[]) => {

    const { text } = await generateText({
        model,
        system: systemPrompt,
        messages: [
            ...knowledgeMessages,
            ...messages
        ],
        stopWhen: stepCountIs(5)
    });

    return text;
}

