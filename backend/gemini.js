const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function generateQuestions(role, difficulty, numberOfQuestions) {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `
Generate ${numberOfQuestions} ${difficulty}-level ${role} interview questions.

Return ONLY a valid JSON array in this format:

[
  {
    "question": "Question here",
    "expectedAnswer": "Expected answer here"
  }
]

Do not include markdown.
Do not use \`\`\`.
Do not add explanations.
Return only JSON.
`,
    });
    return JSON.parse(response.text);
}

 async function evaluateInterview(questions)  {
            const interviewText = questions.map((question) => {
                      return `
                                Question:
                                ${question.question}

                                Expected Answer:
                                ${question.expectedAnswer}

                                User Answer:
                                ${question.userAnswer}
                                `;
        }).join("\n\n");

        const prompt = `
            You are an experienced technical interviewer.

            Evaluate each interview answer independently.

            Scoring Rules:
            - Give a score between 0 and 10.
            - Consider correctness, completeness, and technical accuracy.
            - If the answer is empty, give a score of 0.
            - Keep feedback short, constructive, and specific.

            Interview:

            ${interviewText}

          Return ONLY a valid JSON array.

            Return exactly one object for each interview question.

            Example format:

            [
            {
                "score": 8,
                "feedback": "..."
            }
            ]

            The number of objects in the array MUST equal the number of interview questions.

            Do not include markdown.
            Do not use \`\`\`.
            Do not add explanations.
            Return only JSON.
            `;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
    });
    const result = response.text
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .trim();
    const evaluations = JSON.parse(result);

    console.log("Evaluations:", evaluations);

    return evaluations;
}

module.exports = {
    generateQuestions,
    evaluateInterview
};