import { useRef, useLayoutEffect, useState } from "react";
import { scenes } from "./data";

export function Demo({ onClose }: { onClose: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<keyof typeof scenes>("gate");
  const [role, label, title, text, ...actions] = scenes[step];
  useLayoutEffect(() => {
    const el = modal.current!;
    if (!el.open) el.showModal();
    heading.current?.focus({ preventScroll: true });
    el.scrollTop = 0;
  }, [step]);
  return (
    <dialog
      ref={modal}
      aria-labelledby="demo-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          e.currentTarget.close();
      }}
    >
      <button
        className="close"
        aria-label="Close demo"
        onClick={() => modal.current?.close()}
      >
        <svg>
          <use href="#plus" />
        </svg>
      </button>
      <div id="story" aria-live="polite">
        <div className={"portrait " + role}></div>
        <small>Demo · {label}</small>
        <h2 ref={heading} id="demo-title" tabIndex={-1}>
          {title}
        </h2>
        <p>{text}</p>
        <div className="actions">
          {actions.map(([name, next], i) => (
            <button
              key={next}
              className={i === actions.length - 1 ? "pill" : "outline"}
              data-next={next}
              onClick={() =>
                next === "close" ? modal.current?.close() : setStep(next)
              }
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
