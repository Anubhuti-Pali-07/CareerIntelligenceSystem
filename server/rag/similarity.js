export const getRelevantChunks = (chunks, query) => {
    if (!chunks || !chunks.length) return [];

    const words = query.toLowerCase().split(" ");

    return chunks
        .map(chunk => {
            let score = 0;
            const text = chunk.toLowerCase();

            words.forEach(word => {
                if (text.includes(word)) score++;
            });

            return { chunk, score };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map(item => item.chunk);
};