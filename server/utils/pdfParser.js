import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);

// IMPORTANT: pdf-parse default export fix
const pdfParse = require("pdf-parse");

export const extractTextFromPDF = async (filePath) => {
    try {
        const buffer = fs.readFileSync(filePath);

        const result = await pdfParse(buffer);

        return result.text;
    } catch (error) {
        console.error("PDF Parse Error:", error);
        return "";
    }
};