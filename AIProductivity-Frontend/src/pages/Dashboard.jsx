import { useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const generateAI = async () => {
    const res = await axios.post("http://localhost:5000/api/ai", {
      prompt: input,
    });
    setOutput(res.data.output);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">AI Productivity Hub</h1>

      <textarea 
        className="w-full border p-3 mt-4"
        rows={5}
        onChange={(e) => setInput(e.target.value)}
      />

      <button 
        onClick={generateAI}
        className="bg-blue-600 text-white px-4 py-2 mt-4 rounded"
      >
        Generate
      </button>

      <div className="mt-6 p-4 border rounded bg-gray-50">
        {output}
      </div>
    </div>
  );
}
