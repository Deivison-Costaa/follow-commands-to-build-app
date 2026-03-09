import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Settings, ChevronRight, Calendar, Leaf, BookOpen, Award } from "lucide-react";
import { USER_PROFILE } from "./data";

const AVATARS = ["🐒", "🦜", "🐢", "🦅", "🐸", "🦋", "🦎", "🐍", "🦀", "🐠"];

export function ProfileScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      {/* Profile header */}
      <div className="bg-gradient-to-b from-[#1a4a2e] to-[#2d6a4f] px-4 pt-4 pb-8 text-center rounded-b-3xl">
        <div className="flex justify-end mb-2">
          <button
            onClick={() => navigate("/settings")}
            className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center"
          >
            <Settings className="w-4 h-4 text-white" />
          </button>
        </div>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
          className="w-20 h-20 rounded-full bg-white/20 border-3 border-[#f5a623] flex items-center justify-center mx-auto mb-3"
        >
          <span className="text-4xl">{USER_PROFILE.avatar}</span>
        </motion.div>

        <h2 className="text-white" style={{ fontSize: "1.2rem", fontWeight: 800 }}>
          {USER_PROFILE.name}
        </h2>
        <p className="text-white/60" style={{ fontSize: "0.8rem" }}>
          Nível {USER_PROFILE.level}
        </p>

        <div className="flex items-center justify-center gap-1.5 mt-2 bg-white/15 rounded-full px-4 py-1.5 inline-flex">
          <span>🪙</span>
          <span className="text-white" style={{ fontSize: "1rem", fontWeight: 700 }}>
            {USER_PROFILE.ecoCoins} EcoCoins
          </span>
        </div>
      </div>

      {/* Avatar selector */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-md border border-[#1a4a2e]/5">
          <p className="text-[#1a4a2e] mb-2" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
            Personalizar Avatar
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {AVATARS.map((av) => (
              <button
                key={av}
                className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${
                  av === USER_PROFILE.avatar
                    ? "bg-[#1a4a2e] ring-2 ring-[#f5a623]"
                    : "bg-[#e8f5e9]"
                }`}
              >
                <span className="text-xl">{av}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 mt-4 grid grid-cols-3 gap-2">
        {[
          {
            icon: <Leaf className="w-5 h-5 text-[#4caf50]" />,
            value: `${USER_PROFILE.speciesDiscovered}/${USER_PROFILE.totalSpecies}`,
            label: "Espécies",
          },
          {
            icon: <BookOpen className="w-5 h-5 text-[#2196F3]" />,
            value: `${USER_PROFILE.modulesCompleted}/${USER_PROFILE.totalModules}`,
            label: "Módulos",
          },
          {
            icon: <Calendar className="w-5 h-5 text-[#f5a623]" />,
            value: `${USER_PROFILE.consecutiveDays}`,
            label: "Dias seguidos",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-3 text-center shadow-sm border border-[#1a4a2e]/5"
          >
            <div className="flex justify-center mb-1">{stat.icon}</div>
            <p className="text-[#1a4a2e]" style={{ fontSize: "1.1rem", fontWeight: 800 }}>
              {stat.value}
            </p>
            <p className="text-muted-foreground" style={{ fontSize: "0.65rem" }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#f5a623]" />
            <h3 style={{ fontSize: "0.95rem", fontWeight: 700 }} className="text-[#1a4a2e]">
              Conquistas
            </h3>
          </div>
          <button className="text-[#4caf50] flex items-center gap-0.5" style={{ fontSize: "0.8rem", fontWeight: 600 }}>
            Ver todas
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {USER_PROFILE.badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-3 rounded-xl text-center border ${
                badge.unlocked
                  ? "bg-white border-[#f5a623]/30 shadow-sm"
                  : "bg-gray-50 border-gray-100"
              }`}
            >
              <span className={`text-2xl ${!badge.unlocked ? "grayscale opacity-40" : ""}`}>
                {badge.icon}
              </span>
              <p
                className={badge.unlocked ? "text-[#1a4a2e]" : "text-gray-400"}
                style={{ fontSize: "0.65rem", fontWeight: 600, marginTop: 4 }}
              >
                {badge.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
