export const chunkText = (text, size = 500) => {
    if (!text || typeof text !== "string") return [];

    const clean = text.replace(/\s+/g, " ").trim();

    if (!clean) return [];

    const chunks = [];

    for (let i = 0; i < clean.length; i += size) {
        chunks.push(clean.slice(i, i + size));
    }

    return chunks;
};