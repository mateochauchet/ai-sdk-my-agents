import { openai } from "@ai-sdk/openai";
import { embedMany, embed, cosineSimilarity } from "ai";
import 'dotenv/config';

const model = openai.embedding('text-embedding-3-large');

const values = ["Dog", "Cat", "Bird", "Fish", "Horse", "Cow", "human", "computer"];

const { embeddings, usage } = await embedMany({
    model,
    values,
    maxRetries: 3,
    headers: { 'Custom-Header': 'value' },
});


const vectorDatabase = embeddings.map((embedding, index) => ({
    embedding,
    value: values[index],
}));

const searchTerm = await embed({
    model,
    value: 'farm',
});

const similarity = vectorDatabase.map((item) => {
    return {
        value: item.value,
        similarity: cosineSimilarity(item.embedding, searchTerm.embedding),
    };
});

similarity.sort((a, b) => b.similarity - a.similarity);

console.log(similarity);

//const results = vectorDatabase.filter((item) => cosineSimilarity(item.embedding, searchTerm.embedding) > 0.5);

