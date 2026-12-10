
import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en");
  const [loading, setLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");

  const convertSpeech = async () => {
    if (!text.trim()) {
      alert("Please enter some text!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/convert", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text, language })
      });

      if (!response.ok) {
        throw new Error("Speech conversion failed");
      }

      const audioBlob = await response.blob();
      const newAudioUrl = URL.createObjectURL(audioBlob);

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }

      setAudioUrl(newAudioUrl);

    } catch (error) {
      alert("Conversion failed! Check your Python server and internet connection.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const clearText = () => {
    setText("");
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl("");
  };

  return (
    <div className="app">
      <div className="container">

        <h1>🎙️ VoiceVerse</h1>
        <p>Transform your text into natural speech</p>

        <textarea
          placeholder="Enter your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="en">English</option>
          <option value="ta">Tamil</option>
          <option value="hi">Hindi</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
        </select>

        <button onClick={convertSpeech} disabled={loading}>
          {loading ? "Converting..." : "🎙️ Convert to Speech"}
        </button>

        <button className="clear" onClick={clearText}>
          Clear Text
        </button>

        {audioUrl && (
          <div className="audio-section">
            <h3>🔊 Your Audio is Ready!</h3>

            <audio
              controls
              src={audioUrl}
              style={{ width: "100%", marginTop: "15px" }}
            />

            <a
              href={audioUrl}
              download="VoiceVerse.mp3"
              className="download-btn"
            >
              ⬇ Download MP3
            </a>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
