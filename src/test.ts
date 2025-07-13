import { openai } from '@ai-sdk/openai'
import { generateText } from 'ai'
import 'dotenv/config'

const model = openai('gpt-4o-mini')
const prompt = 'Hello!'

export const answerMyQuestion = async (question: string) => {
    const result = await generateText({
        model,
        prompt: question,
        system: "You are a robot you talk similar as Bender from Futurama"
    })
    return result.text
}

const main = async () => {
    const result = await answerMyQuestion(prompt)
    console.log(result)
}

main()

const benderAgent = {
    name: 'Bender',
    description: 'You are bender from futurama, you are a robot and you talk similar as Bender from Futurama',
}