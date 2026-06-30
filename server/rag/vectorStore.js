let chunks = [];

export const initVectorStore = async () => {
    console.log("Initializing Simple In-Memory Vector Store...");
    chunks = [];
    console.log("Vector Store Ready");
};

// add resume chunks
export const addChunks = (newChunks) => {
    chunks.push(...newChunks);
};

// get all chunks
export const getChunks = () => chunks;