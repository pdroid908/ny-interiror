import { useEffect, useRef } from "react";
import "./Bg.css";

export default function Bg() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = bgRef.current;
    if (!background) return;

    const updateBackground = () => {
      const scrollProgress = window.scrollY / Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );

      background.style.setProperty(
        "--scroll-progress",
        scrollProgress.toFixed(4),
      );
      background.style.setProperty(
        "--scroll-y",
        `${Math.round(window.scrollY * -0.025)}px`,
      );
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      background.style.setProperty("--pointer-x", x.toFixed(3));
      background.style.setProperty("--pointer-y", y.toFixed(3));
    };

    updateBackground();
    window.addEventListener("scroll", updateBackground, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateBackground);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  return (
    <div ref={bgRef} className="interior-bg-preview" aria-hidden="true">
      <div className="interior-bg-preview__ceiling" />
      <div className="interior-bg-preview__wall" />
      <div className="interior-bg-preview__floor" />
      <div className="interior-bg-preview__light" />
      <div className="interior-bg-preview__grain" />
    </div>
  );
}
