import { useEffect, useRef, useState } from "react";
import "./experiments.css";

export function RequestRace() {
  const [round, reset] = useState(0);
  return (
    <section className="experiment" aria-label="Out-of-order replies">
      <div className="lab-head">
        <strong>Which title wins?</strong>
        <button onClick={() => reset((r) => r + 1)}>Reset</button>
      </div>
      <Race key={round} />
    </section>
  );
}

function Race() {
  const [task, setTask] = useState(42);
  const [naive, setNaive] = useState("Waiting");
  const [safe, setSafe] = useState("Waiting");
  const [sent, setSent] = useState<number[]>([]);
  const replies = useRef(new Map<number, () => void>());
  useEffect(() => {
    let ignore = false;
    const title = task === 42 ? "Review checkout" : "Fix search";
    replies.current.set(task, () => {
      setNaive(title);
      if (!ignore) setSafe(title);
    });
    return () => {
      ignore = true;
    };
  }, [task]);
  function deliver(id: number) {
    replies.current.get(id)?.();
    setSent((old) => [...old, id]);
  }
  return (
    <>
      <p>
        Task 42 is loading. Switch to 43, then deliver the replies in either
        order.
      </p>
      <div className="lab-actions">
        <button disabled={task === 43} onClick={() => setTask(43)}>
          Open task 43
        </button>
        {[43, 42].map((id) => (
          <button
            key={id}
            disabled={task !== 43 || sent.includes(id)}
            onClick={() => deliver(id)}
          >
            Reply {id}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        <small>
          Viewing {task} · Replies {sent.join(" → ") || "pending"}
        </small>
        <div className="lab-pair">
          <span>Accept every reply</span>→<strong>{naive}</strong>
        </div>
        <div className="lab-pair">
          <span>Ignore old replies</span>→<strong>{safe}</strong>
        </div>
        {sent.includes(42) && (
          <p>
            The cleanup for 42 ran when you switched tasks. Only the first panel
            accepts its late answer.
          </p>
        )}
      </div>
    </>
  );
}
