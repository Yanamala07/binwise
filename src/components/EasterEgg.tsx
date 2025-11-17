import { useState } from "react";

export default function EasterEgg() {
  const [clicks, setClicks] = useState(0);
  const [show, setShow] = useState(false);

  const handleClick = () => {
    const newClicks = clicks + 1;
    setClicks(newClicks);

    if (newClicks === 5) {
      setShow(true);
      setTimeout(() => setShow(false), 3000);
      setClicks(0);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        className="opacity-0 hover:opacity-100 transition-opacity absolute bottom-4 right-4 text-xs text-slate-700"
        aria-label="Secret"
      >
        🥚
      </button>

      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="glass-strong p-8 rounded-2xl animate-bounce shadow-2xl">
            <p className="text-2xl mb-2">🎉 You found it!</p>
            <p className="text-sm text-slate-400">
              Fun fact: This app has classified{" "}
              {Math.floor(Math.random() * 10000)} items across all users*
            </p>
            <p className="text-xs text-slate-600 mt-2">
              *totally made up number
            </p>
          </div>
        </div>
      )}
    </>
  );
}