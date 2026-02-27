import { useEffect, useRef } from "react";

const ChessPuzzle = () => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const id = "14648559";

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      // Security: only accept messages from chess.com
      if (e.origin !== "https://www.chess.com") return;

      const data = e.data as any;
      if (!data || data.id !== id) return;

      const frameHeight = Number(data.frameHeight);
      if (!Number.isFinite(frameHeight)) return;

      if (iframeRef.current) {
        iframeRef.current.style.height = `${frameHeight + 37}px`;
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      id={id}
      title="My favorite game"
      src={`https://www.chess.com/emboard?id=${id}`}
      style={{ width: "100%", border: "none" }}
      frameBorder={0}
      allowTransparency={true as any}
    />
  );
}

export default ChessPuzzle;