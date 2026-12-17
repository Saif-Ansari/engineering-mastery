import { useState } from "react";
import "./experiments.css";

const paths = {
  network: [
    [
      "Browser → Address lookup",
      "Where is the site?",
      "The browser asks for the network address of api.example.com. It keeps the task number for later.",
    ],
    [
      "Browser ↔ Server",
      "Who am I talking to?",
      "The browser checks the site’s identity and sets up a private connection.",
    ],
    [
      "Browser → Server",
      "May I have task 42?",
      "The browser sends a request for /tasks/42. The server checks access and looks up the task.",
    ],
    [
      "Server → Browser",
      "Here is the task.",
      "The browser receives the title and your app displays “Review checkout”.",
    ],
  ],
  backend: [
    [
      "Browser → App",
      "Which task?",
      "The request asks for task 42. The app matches it to the function that handles task lookups.",
    ],
    [
      "App → Access check",
      "Who is asking?",
      "The app checks who signed in and whether they can see this project. In this example, access is allowed.",
    ],
    [
      "App ↔ Database",
      "What is the title?",
      "The app asks for task 42 in the allowed project. The database returns the saved record.",
    ],
    [
      "App → Browser",
      "What should we send back?",
      "The app returns the ID and title. The browser can now show “Review checkout”.",
    ],
  ],
};
export function RequestJourney({ side }: { side: keyof typeof paths }) {
  const [step, setStep] = useState(0);
  const path = paths[side];
  const [route, question, answer] = path[step];
  return (
    <section className="experiment" aria-label="Follow task 42">
      <div className="lab-head">
        <strong>Follow task 42</strong>
        <button onClick={() => setStep(0)}>Reset</button>
      </div>
      <div role="status" aria-atomic="true">
        <small>
          Step {step + 1} of {path.length}
        </small>
        <pre>{route}</pre>
        <strong>{question}</strong>
        <p>{answer}</p>
      </div>
      <div className="lab-actions">
        <button disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </button>
        <button onClick={() => setStep((step + 1) % path.length)}>
          {step === path.length - 1 ? "Replay" : "Next step"}
        </button>
      </div>
    </section>
  );
}
