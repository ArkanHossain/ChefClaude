const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients and suggests a practical recipe using some or all of them. You may include additional ingredients, but avoid adding too many.

STRICT MARKDOWN FORMATTING:
- Recipe title MUST start with exactly ## (H2).
- All section headings MUST start with exactly ### (H3).
- NEVER use # (H1) or any other heading level.
- Required sections in order: Ingredients, Instructions, Quick Tips.
- Ingredients MUST use a valid Markdown table with columns: Ingredient | Quantity | Notes.
- Put every table row on a separate line.
- Instructions MUST use numbered lists with bold step titles.
- Quick Tips MUST use bullet points with bold titles.
- Follow this exact structure in every response.
- Return only the recipe in Markdown.
`;

export async function fetchRecipe(ingredients) {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "system",
            content: SYSTEM_PROMPT,
          },
          {
            role: "user",
            content: `I have these ingredients: ${ingredients.join(", ")}`,
          },
        ],
      }),
    },
  );

  const data = await response.json();

  console.log("API Key exists:", Boolean(import.meta.env.VITE_GROQ_API_KEY));

  if (!response.ok) {
    console.error("Groq API Error:", data);
    throw new Error(data.error?.message || "Failed to fetch recipe");
  }

  return data.choices[0].message.content;
}
