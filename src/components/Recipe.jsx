import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Recipe({ recipe }) {
  return (
    <section className="section recipe-container">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{recipe}</ReactMarkdown>
    </section>
  );
}
