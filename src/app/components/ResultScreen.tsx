import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { Star, ArrowRight, Home } from "lucide-react";

export function ResultScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as { score?: number; stars?: number; fromGame?: string }) || {
    score: 150,
    stars: 2,
  };

  const stars = state.stars || 2;
  const score = state.score || 150;

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#1a4a2e] to-[#2d6a4f] items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        {/* Stars */}
        <div className="flex items-center justify-center gap-3 mb-4">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: i * 0.2, type: "spring" }}
            >
              <Star
                className={`w-12 h-12 ${
                  i <= stars ? "text-[#f5a623] fill-[#f5a623]" : "text-white/20"
                }`}
              />
            </motion.div>
          ))}
        </div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-white mb-2"
          style={{ fontSize: "1.8rem", fontWeight: 800 }}
        >
          {stars >= 3 ? "Incrível!" : stars >= 2 ? "Muito Bem!" : "Bom Trabalho!"}
        </motion.h1>

        <p className="text-white/70 mb-6" style={{ fontSize: "0.9rem" }}>
          Fase completada com sucesso
        </p>

        {/* Coins earned */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1, type: "spring" }}
          className="bg-white/15 backdrop-blur-sm rounded-2xl px-8 py-5 mb-6 inline-block"
        >
          <p className="text-white/60 mb-1" style={{ fontSize: "0.8rem" }}>
            EcoCoins ganhos
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-3xl">🪙</span>
            <span className="text-white" style={{ fontSize: "2.2rem", fontWeight: 800 }}>
              +{score}
            </span>
          </div>
        </motion.div>

        {/* Daily challenge badge */}
        {stars >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="bg-[#f5a623]/20 border border-[#f5a623]/40 rounded-xl px-4 py-3 mb-6 flex items-center gap-3"
          >
            <span className="text-2xl">🏅</span>
            <div className="text-left">
              <p className="text-[#f5a623]" style={{ fontSize: "0.8rem", fontWeight: 700 }}>
                Desafio Diário Completo!
              </p>
              <p className="text-white/60" style={{ fontSize: "0.7rem" }}>
                +50 EcoCoins bônus
              </p>
            </div>
          </motion.div>
        )}

        {/* Buttons */}
        <div className="space-y-3 w-full max-w-xs mx-auto">
          <button
            onClick={() => navigate("/game/identify")}
            className="w-full py-3.5 bg-[#4caf50] text-white rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            style={{ fontWeight: 700 }}
          >
            Próxima fase
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => navigate("/home")}
            className="w-full py-3.5 bg-white/15 text-white rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            style={{ fontWeight: 600 }}
          >
            <Home className="w-4 h-4" />
            Voltar ao mapa
          </button>
        </div>
      </motion.div>
    </div>
  );
}
