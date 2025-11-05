import React, { useState } from "react";
import "./ImageGenerator.css"; // optional for styling

const ImageGenerator = () => {
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setImageUrl(null);

    try {
      const res = await fetch("http://localhost:5000/api/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (data.image_url) {
        setImageUrl(data.image_url);
      } else if (data.error) {
        alert("Error: " + data.error);
      }
    } catch (e) {
      alert("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel">
      <h2>AI Image Generator</h2>
      <p>
        Enter a prompt (e.g., "Diagram of DNA replication in a simple style")
      </p>

      <div className="input-row">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter image prompt..."
          onKeyDown={(e) => e.key === "Enter" && generateImage()}
        />
        <button onClick={generateImage} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div className="image-preview">
        {imageUrl ? (
          <img src={imageUrl} alt="Generated" />
        ) : (
          <em>No image yet</em>
        )}
      </div>
    </section>
  );
};

export default ImageGenerator;
