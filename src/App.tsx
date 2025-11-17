import { useState, useCallback, useEffect } from "react";
import ImageUploader from "./components/ImageUploader";
import ResultCard from "./components/ResultCard";
import InstallPrompt from "./components/InstallPrompt";
import Stats from "./components/Stats";
import History from "./components/History";
import Tips from "./components/Tips";
import AnimatedBackground from "./components/AnimatedBackground";
import Logo from "./components/Logo";
import EasterEgg from "./components/EasterEgg";
import TimeBasedGreeting from "./components/TimeBasedGreeting";
import { classifyWasteImage } from "./services/wasteClassifier";
import type {
  ClassificationResult,
  ClassificationError,
} from "./types/classification";
import { useRegisterSW } from "virtual:pwa-register/react";
import { useClassificationHistory } from "./hooks/useClassificationHistory";

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isClassifying, setIsClassifying] = useState(false);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const { history, addToHistory, clearHistory, removeItem, getStats } =
    useClassificationHistory();
  const stats = getStats();

  useEffect(() => {
    document.documentElement.classList.add("dark");

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log("SW Registered:", r);
    },
    onRegisterError(error) {
      console.error("SW registration error", error);
    },
  });

  const handleImageSelect = useCallback(
    async (imageDataUrl: string, file: File) => {
      setSelectedImage(imageDataUrl);
      setResult(null);
      setError(null);
      setIsClassifying(true);

      try {
        const classificationResult = await classifyWasteImage(file);
        setResult(classificationResult);
        addToHistory(classificationResult, imageDataUrl);
      } catch (err) {
        const classificationError = err as ClassificationError;
        setError(
          classificationError.message ||
            "Failed to classify image. Please try again."
        );
        console.error("Classification error:", err);
      } finally {
        setIsClassifying(false);
      }
    },
    [addToHistory]
  );

  const handleReset = useCallback(() => {
    setSelectedImage(null);
    setResult(null);
    setError(null);
    setIsClassifying(false);
  }, []);

  const closeUpdatePrompt = () => {
    setNeedRefresh(false);
  };

  const handleViewHistoryItem = (item: any) => {
    setSelectedImage(item.imageUrl);
    setResult(item);
    setShowHistory(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      <EasterEgg />

      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 0%, #10b981 50%, transparent 100%)",
          transform: `translateX(${mousePosition.x}px) translateY(${mousePosition.y}px)`,
          transition: "transform 0.3s ease-out",
        }}
      />

      {needRefresh && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-2xl shadow-2xl slide-up max-w-md">
          <div className="px-6 py-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 text-emerald-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white mb-1">
                Update available
              </p>
              <p className="text-xs text-slate-400 mb-3">
                We've made some improvements. Reload to get the latest version.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => updateServiceWorker(true)}
                  className="text-xs bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Update now
                </button>
                <button
                  onClick={closeUpdatePrompt}
                  className="text-xs text-slate-400 hover:text-slate-300 transition-colors"
                >
                  Maybe later
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <InstallPrompt />

      <main className="container mx-auto px-4 py-8 max-w-6xl relative z-10">
        <header className="mb-12 slide-up">
          <div className="flex items-start gap-6 mb-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-emerald-500/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              <div className="relative glass-strong p-4 rounded-2xl">
                <Logo className="w-16 h-16 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500" />
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-5xl md:text-6xl font-bold mb-3 leading-tight">
                <span className="bg-linear-to-r from-emerald-400 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Waste Classifier
                </span>
              </h1>
              <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
                Point your camera at trash, get instant disposal advice.{" "}
                <br className="hidden sm:block" />
                Because even garbage deserves a proper home.
              </p>
            </div>

            {stats.total > 0 && (
              <button
                onClick={() => setShowHistory(!showHistory)}
                className="hidden md:flex glass hover:glass-strong px-5 py-3 rounded-xl items-center gap-3 transition-all group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-medium text-slate-300">
                    {stats.total} items sorted
                  </span>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>
        </header>

        {showHistory ? (
          <div className="slide-up">
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="md:col-span-2">
                <History
                  history={history}
                  onClear={clearHistory}
                  onRemove={removeItem}
                  onViewItem={handleViewHistoryItem}
                />
              </div>
              <div>
                <Stats {...stats} />
                <button
                  onClick={() => setShowHistory(false)}
                  className="w-full mt-4 glass hover:glass-strong text-slate-200 font-medium px-6 py-4 rounded-xl transition-all group"
                >
                  <span className="inline-flex items-center gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 19l-7-7m0 0l7-7m-7 7h18"
                      />
                    </svg>
                    Back to scanner
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-3 space-y-6 slide-up">
              {!selectedImage && <TimeBasedGreeting />}

              {!selectedImage ? (
                <ImageUploader onImageSelect={handleImageSelect} />
              ) : (
                <>
                  <ResultCard
                    imageUrl={selectedImage}
                    result={result}
                    isLoading={isClassifying}
                    error={error}
                  />
                  <button
                    onClick={handleReset}
                    className="w-full glass hover:glass-strong text-slate-200 font-semibold px-8 py-5 rounded-xl transition-all group relative overflow-hidden"
                  >
                    <span className="relative z-10 inline-flex items-center gap-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                        />
                      </svg>
                      Scan another item
                    </span>
                    <div className="absolute inset-0 bg-linear-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  </button>
                </>
              )}
            </div>

            <div
              className="md:col-span-2 slide-up"
              style={{ animationDelay: "0.1s" }}
            >
              <Tips />

              {stats.total > 0 && (
                <div className="mt-6 glass rounded-xl p-6">
                  <h3 className="text-sm font-semibold text-slate-300 mb-4">
                    Quick stats
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        Total scans
                      </span>
                      <span className="text-lg font-bold text-emerald-400">
                        {stats.total}
                      </span>
                    </div>
                    <div className="h-px bg-slate-700/50" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">
                        Diverted from landfill
                      </span>
                      <span className="text-lg font-bold text-green-400">
                        {stats.recycling + stats.compost}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowHistory(true)}
                    className="mt-4 w-full text-xs text-emerald-400 hover:text-emerald-300 transition-colors py-2"
                  >
                    View full history →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="relative z-10 mt-24 pb-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="glass rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="text-slate-400 text-sm mb-2">
                  Built by someone who got tired of guessing which bin to use
                </p>
                <p className="text-slate-500 text-xs">
                  Powered by Hugging Face • React • Vite • Too much coffee
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <a
                  href="https://github.com/rajanarahul93/binwise"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  GitHub
                </a>
                <span>•</span>
                <a
                  href="https://huggingface.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  API
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
