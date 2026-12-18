import axios from "axios";

export const generateInterviewQuestions = async (interview) => {
  const prompt = `You are a technical interviewer. Generate ${interview.numberOfQuestions} interview questions.
Role: ${interview.role}
Company: ${interview.company}
Experience level: ${interview.experienceLevel}
Difficulty: ${interview.difficulty}
Tech stack: ${interview.techStack.join(", ")}

Return ONLY a JSON array with no markdown. Each item:
{"questionText": "...", "type": "Technical" | "Behavioral" | "Coding", "topic": "...", "difficulty": "Easy" | "Medium" | "Hard"}`;

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    { model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], temperature: 0.5 },
    { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" } }
  );

  const raw = response.data.choices[0].message.content.trim();
  const cleaned = raw.replace(/```json|```/g, "").trim();

  let questions;
  try {
    questions = JSON.parse(cleaned);
  } catch {
    throw new Error("AI returned malformed question data. Please try again.");
  }
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error("AI did not return any questions.");
  }
  return questions;
};