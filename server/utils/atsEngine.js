export const calculateATSScore = (text) => {
    const lowerText = text.toLowerCase();

    let score = 0;

    const skills = [
        "javascript",
        "react",
        "node",
        "express",
        "mongodb",
        "html",
        "css",
        "python",
        "sql"
    ];

    let matchedSkills = [];

    skills.forEach(skill => {
        if (lowerText.includes(skill)) {
            score += 8;
            matchedSkills.push(skill);
        }
    });

    if (lowerText.includes("experience")) score += 5;
    if (lowerText.includes("education")) score += 5;
    if (lowerText.includes("project")) score += 5;
    if (lowerText.includes("skills")) score += 5;

    const wordCount = text.split(/\s+/).length;

    if (wordCount > 300) score += 5;
    if (wordCount > 600) score += 5;

    if (text.includes("•") || text.includes("-")) {
        score += 5;
    }

    if (score > 100) score = 100;

    return {
        score,
        matchedSkills,
        missingSkills: skills.filter(s => !matchedSkills.includes(s)),
        wordCount
    };
};