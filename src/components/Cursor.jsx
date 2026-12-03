"use client";
import { useEffect, useRef, useState } from "react";

export default function Cursor() {
  const cursorRef = useRef(null);
  const visualRef = useRef(null);
  // null = unknown (SSR), true = touch device, false = mouse device
  const [isTouch, setIsTouch] = useState(null);

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (isTouch !== false) return;
    const cursor = cursorRef.current;
    const visual = visualRef.current;
    if (!cursor || !visual) return;

    const onMove = (event) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    };
    const getInteractiveTarget = (target) =>
      target instanceof Element ? target.closest("a, button") : null;
    const onPointerOver = (event) => {
      const target = getInteractiveTarget(event.target);
      if (target && !target.contains(event.relatedTarget)) {
        visual.style.transform = "scale(2.6)";
      }
    };
    const onPointerOut = (event) => {
      const target = getInteractiveTarget(event.target);
      if (target && !target.contains(event.relatedTarget)) {
        visual.style.transform = "scale(1)";
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, [isTouch]);

  if (isTouch !== false) return null;

  return (
    <div
      ref={cursorRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 38,
        height: 38,
        pointerEvents: "none",
        zIndex: 99999,
        transform: "translate3d(-200px, -200px, 0) translate(-50%, -50%)",
        willChange: "transform",
      }}
    >
      <span
        ref={visualRef}
        style={{
          display: "block",
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          background: "#fff",
          mixBlendMode: "difference",
          transform: "scale(1)",
          transition: "transform 180ms ease-out",
        }}
      />
    </div>
  );
}
