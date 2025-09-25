import Timer from "../components/Timer";

export default function WritingWindow({ prompt }) {
  return (
    <div>
      <p>Writing Prompt: {prompt}</p>
      <div>Timer here</div>
      <Timer />
      <textarea
        name="object-post"
        id="object-post"
        rows="5"
        style={{ width: "100%" }}
        placeholder="Start writing about the object... Focus on sensory details, memories, and emotions. Don't stop to think or edit too much."
      ></textarea>
    </div>
  );
}
