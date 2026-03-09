import { useState } from "react";
import { motion } from "motion/react";
import { Trophy } from "lucide-react";
import { RANKING_DATA, USER_PROFILE } from "./data";

export function RankingScreen() {
  const [filter, setFilter] = useState<"geral" | "semanal" | "amigos">("geral");
  const filters = [
    { key: "geral" as const, label: "Geral" },
    { key: "semanal" as const, label: "Semanal" },
    { key: "amigos" as const, label: "Amigos" },
  ];

  const podiumColors = ["bg-[#f5a623]", "bg-[#9e9e9e]", "bg-[#cd7f32]"];
  const podiumSizes = ["w-16 h-16", "w-13 h-13", "w-13 h-13"];

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="px-4 pt-3 mb-3">
        <div className="flex items-center gap-2 mb-3">
          <Trophy className="w-5 h-5 text-[#f5a623]" />
          <h1 style={{ fontSize: "1.2rem", fontWeight: 800 }} className="text-[#1a4a2e]">
            Ranking
          </h1>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 bg-[#e8f5e9] rounded-xl p-1">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex-1 py-2 rounded-lg transition-all ${
                filter === f.key
                  ? "bg-[#1a4a2e] text-white shadow-sm"
                  : "text-[#1a4a2e]"
              }`}
              style={{ fontSize: "0.8rem", fontWeight: 600 }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 px-4 mb-4">
        {[1, 0, 2].map((pos) => {
          const user = RANKING_DATA[pos];
          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: pos * 0.15 }}
              className="flex flex-col items-center"
            >
              <div className={`${podiumSizes[pos]} rounded-full ${podiumColors[pos]} flex items-center justify-center shadow-lg mb-1.5 relative`}>
                <span className={pos === 0 ? "text-3xl" : "text-2xl"}>{user.avatar}</span>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                  <span style={{ fontSize: "0.65rem", fontWeight: 800 }} className="text-[#1a4a2e]">
                    {pos + 1}
                  </span>
                </div>
              </div>
              <p className="text-[#1a4a2e]" style={{ fontSize: "0.75rem", fontWeight: 700, textAlign: "center" }}>
                {user.name.split(" ")[0]}
              </p>
              <p className="text-[#f5a623]" style={{ fontSize: "0.7rem", fontWeight: 700 }}>
                {user.score}
              </p>
              <div
                className={`w-16 mt-1 rounded-t-lg ${podiumColors[pos]}/20`}
                style={{ height: pos === 0 ? 60 : pos === 1 ? 44 : 32 }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Rest of ranking */}
      <div className="px-4 space-y-2">
        {RANKING_DATA.slice(3).map((user, i) => (
          <motion.div
            key={user.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.05 }}
            className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm border border-[#1a4a2e]/5"
          >
            <span className="w-6 text-center text-muted-foreground" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
              {i + 4}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#e8f5e9] flex items-center justify-center">
              <span className="text-lg">{user.avatar}</span>
            </div>
            <div className="flex-1">
              <p className="text-[#1a4a2e]" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                {user.name}
              </p>
              <p className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>
                Nível {user.level}
              </p>
            </div>
            <p className="text-[#f5a623]" style={{ fontSize: "0.9rem", fontWeight: 700 }}>
              {user.score}
            </p>
          </motion.div>
        ))}

        {/* Current user */}
        <div className="bg-[#1a4a2e] rounded-xl px-4 py-3 flex items-center gap-3 shadow-md mt-3">
          <span className="w-6 text-center text-white/70" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
            15
          </span>
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <span className="text-lg">{USER_PROFILE.avatar}</span>
          </div>
          <div className="flex-1">
            <p className="text-white" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
              Você
            </p>
            <p className="text-white/60" style={{ fontSize: "0.7rem" }}>
              Nível {USER_PROFILE.level}
            </p>
          </div>
          <p className="text-[#f5a623]" style={{ fontSize: "0.9rem", fontWeight: 700 }}>
            {USER_PROFILE.ecoCoins}
          </p>
        </div>
      </div>
    </div>
  );
}
