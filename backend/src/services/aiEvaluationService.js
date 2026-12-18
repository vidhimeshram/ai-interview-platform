import axios from "axios";

const callAI = async (prompt, temperature = 0.3) => {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    { model: "gpt-4o-mini", messages: [{ role: "user", content: prompt }], temperature },
    { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" } }
  );
  return response.data.choices[0].message.content.trim().replace(/```json|```/g, "").trim();
};

export const evaluateAnswer = async (questionText, answerText) => {
  const prompt = `You are a strict but fair interviewer. Evaluate this answer.
Question: ${questionText}
Candidate's answer: ${answerText}

Return ONLY JSON: {"score": <integer 0-10>, "feedback": "<2-3 sentences: what was good, what was missing>"}`;

  try {
    return JSON.parse(await callAI(prompt));
  } catch {
    return { score: 5, feedback: "Evaluation could not be parsed automatically. Please review manually." };
  }
};

export const generateOverallFeedback = async (questions) => {
  const avgScore = questions.reduce((sum, q) => sum + (q.score || 0), 0) / questions.length;

  const summary = questions
    .map((q, i) => `Q${i + 1}: ${q.questionText}\nScore: ${q.score}/10\nFeedback: ${q.feedback}`)
    .join("\n\n");
  const prompt = `Here are a candidate's interview results:\n${summary}\n\nAverage score: ${avgScore.toFixed(1)}/10.
Return ONLY JSON: {"overallFeedback": "<3-4 sentences: strengths, weaknesses, what to practice>"}`;

  let overallFeedback;
  try {
    overallFeedback = JSON.parse(await callAI(prompt)).overallFeedback;
  } catch {
    overallFeedback = "Solid overall performance. Keep practicing for more consistency.";
  }
  return { overallScore: Math.round(avgScore * 10) / 10, overallFeedback };
};