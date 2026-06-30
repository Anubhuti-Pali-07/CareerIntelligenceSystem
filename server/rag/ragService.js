import { getChunks } from "./vectorStore.js";
import { getRelevantChunks } from "./similarity.js";

export const getRelevantContext = (query) => {
    const chunks = getChunks();

    if (!chunks.length) {
        throw new Error("No resume data found in RAG store");
    }

    const relevant = getRelevantChunks(chunks, query);

    return relevant.join("\n");
};