import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Clock, Star } from "lucide-react";
import { MATCH_GAME_ITEMS } from "./data";

interface Card {
  id: number;
  pairId: number;
  emoji: string;
  name: string;
  flipped: boolean;
  matched: boolean;
}

export function MatchGame() {
  const navigate = useNavigate();
  const [cards, setCards] = useState<Card[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    const shuffled = [...MATCH_GAME_ITEMS, ...MATCH_GAME_ITEMS]
      .map((item, index) => ({
        id: index,
        pairId: item.id,
        emoji: item.emoji,
        name: item.name,
        flipped: false,
        matched: false,
      }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  useEffect(() => {
    if (timer <= 0 || matches >= MATCH_GAME_ITEMS.length) {
      setGameOver(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, matches]);

  const handleCardClick = useCallback(
    (index: number) => {
      if (gameOver || selected.length >= 2 || cards[index].flipped || cards[index].matched) return;

      const newCards = [...cards];
      newCards[index].flipped = true;
      setCards(newCards);

      const newSelected = [...selected, index];
      setSelected(newSelected);

      if (newSelected.length === 2) {
        const [first, second] = newSelected;
        if (cards[first].pairId === cards[second].pairId) {
          setTimeout(() => {
            const matched = [...cards];
            matched[first].matched = true;
            matched[second].matched = true;
            setCards(matched);
            setScore((s) => s + 50);
            setMatches((m) => m + 1);
            setSelected([]);
          }, 400);
        } else {
          setTimeout(() => {
            const reset = [...cards];
            reset[first].flipped = false;
            reset[second].flipped = false;
            setCards(reset);
            setSelected([]);
          }, 800);
        }
      }
    },
    [cards, selected, gameOver]
  );

  if (gameOver) {
    const stars = matches >= MATCH_GAME_ITEMS.length ? 3 : matches >= 4 ? 2 : 1;
    const coins = matches * 30;
    navigate("/result", {
      state: { score: coins, stars, fromGame: "match" },
    });
    return null;
  }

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
        <h2 className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}>
          Combinar Fauna
        </h2>
        <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-full">
          <Star className="w-3.5 h-3.5 text-[#f5a623]" />
          <span className="text-white" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
            {score}
          </span>
        </div>
      </div>

      {/* Timer */}
      <div className="px-4 mb-3">
        <div className="flex items-center gap-2 mb-1">
          <Clock className="w-3.5 h-3.5 text-white/70" />
          <span className="text-white/70" style={{ fontSize: "0.75rem" }}>
            {timer}s restantes
          </span>
        </div>
        <div className="w-full h-2 bg-white/20 rounded-full">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${(timer / 60) * 100}%`,
              background: timer > 20 ? "#4caf50" : timer > 10 ? "#f5a623" : "#d4183d",
            }}
          />
        </div>
      </div>

      {/* Game board */}
      <div className="flex-1 px-4 pb-4">
        <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
          {cards.map((card, index) => (
            <motion.button
              key={card.id}
              onClick={() => handleCardClick(index)}
              whileTap={{ scale: 0.95 }}
              className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                card.matched
                  ? "bg-[#4caf50]/30 border-2 border-[#4caf50]"
                  : card.flipped
                  ? "bg-white shadow-lg"
                  : "bg-white/15 border border-white/20"
              }`}
            >
              {card.flipped || card.matched ? (
                <motion.div
                  initial={{ rotateY: 90 }}
                  animate={{ rotateY: 0 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-3xl">{card.emoji}</span>
                  <span
                    className={card.matched ? "text-white" : "text-[#1a4a2e]"}
                    style={{ fontSize: "0.65rem", fontWeight: 600 }}
                  >
                    {card.name}
                  </span>
                </motion.div>
              ) : (
                <span className="text-2xl">🍃</span>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Matches counter */}
      <div className="px-4 pb-4 text-center">
        <p className="text-white/60" style={{ fontSize: "0.8rem" }}>
          Pares encontrados: {matches}/{MATCH_GAME_ITEMS.length}
        </p>
      </div>
    </div>
  );
}
