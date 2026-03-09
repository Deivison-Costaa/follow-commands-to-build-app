import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Check, X } from "lucide-react";
import { QUIZ_QUESTIONS } from "./data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function IdentifyGame() {
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(15);
  const [answered, setAnswered] = useState<string | null>(null);
  const [correct, setCorrect] = useState(0);

  const question = QUIZ_QUESTIONS[currentQ];

  useEffect(() => {
    if (answered) return;
    if (timer <= 0) {
      handleAnswer("");
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, answered]);

  const handleAnswer = (answer: string) => {
    if (answered) return;
    setAnswered(answer);
    const isCorrect = answer === question.correctAnswer;
    if (isCorrect) {
      setScore((s) => s + 50);
      setCorrect((c) => c + 1);
    }

    setTimeout(() => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ((q) => q + 1);
        setTimer(15);
        setAnswered(null);
      } else {
        const stars = correct + (isCorrect ? 1 : 0) >= 4 ? 3 : correct + (isCorrect ? 1 : 0) >= 2 ? 2 : 1;
        navigate("/micro-content", {
          state: { score: score + (isCorrect ? 50 : 0), stars },
        });
      }
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#1a4a2e] to-[#2d6a4f]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <button
          onClick={() => navigate("/home")}
          className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-white" />
        </button>
        <div className="flex items-center gap-1.5">
          {QUIZ_QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i < currentQ ? "bg-[#4caf50]" : i === currentQ ? "bg-[#f5a623]" : "bg-white/30"
              }`}
            />
          ))}
        </div>
        <div className="bg-white/15 px-3 py-1.5 rounded-full">
          <span className="text-white" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
            🪙 {score}
          </span>
        </div>
      </div>

      {/* Timer bar */}
      <div className="px-4 mb-2">
        <div className="flex items-center gap-2 mb-1">
          <Clock className="w-3.5 h-3.5 text-white/70" />
          <span className="text-white/70" style={{ fontSize: "0.75rem" }}>
            {timer}s
          </span>
        </div>
        <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            animate={{ width: `${(timer / 15) * 100}%` }}
            style={{
              background: timer > 8 ? "#4caf50" : timer > 4 ? "#f5a623" : "#d4183d",
            }}
          />
        </div>
      </div>

      {/* Question label */}
      <div className="px-4 mb-3">
        <p className="text-white/80 text-center" style={{ fontSize: "0.9rem", fontWeight: 600 }}>
          Qual espécie é esta?
        </p>
      </div>

      {/* Species image */}
      <div className="px-6 mb-4">
        <div className="rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
          <ImageWithFallback
            src={question.image}
            alt="Espécie"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Options */}
      <div className="px-4 flex-1 flex flex-col gap-2.5 pb-6">
        {question.options.map((option) => {
          const isCorrectAnswer = option === question.correctAnswer;
          const isSelected = answered === option;
          let bgColor = "bg-white/12 border-white/20";
          if (answered) {
            if (isCorrectAnswer) bgColor = "bg-[#4caf50]/30 border-[#4caf50]";
            else if (isSelected) bgColor = "bg-red-500/30 border-red-500";
          }
          return (
            <motion.button
              key={option}
              onClick={() => handleAnswer(option)}
              whileTap={!answered ? { scale: 0.97 } : {}}
              className={`w-full py-3.5 px-4 rounded-xl border transition-all flex items-center justify-between ${bgColor}`}
            >
              <span className="text-white" style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                {option}
              </span>
              {answered && isCorrectAnswer && (
                <Check className="w-5 h-5 text-[#4caf50]" />
              )}
              {answered && isSelected && !isCorrectAnswer && (
                <X className="w-5 h-5 text-red-400" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
