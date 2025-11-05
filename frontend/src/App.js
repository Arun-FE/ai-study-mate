import React from "react";
import ChatPanel from "./components/ChatPanel";
import ImagePanel from "./components/ImagePanel";

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>AI StudyMate</h1>
        <p>Chat assistant + Image generator (OpenAI APIs)</p>
      </header>
      <main>
        <ChatPanel />
        <ImagePanel />
      </main>
    </div>
  );
}
