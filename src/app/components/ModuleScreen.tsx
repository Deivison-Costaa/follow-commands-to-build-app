import { useParams, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Play, Lock } from "lucide-react";
import { MODULES_DATA, SPECIES_DATA } from "./data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ModuleScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const mod = MODULES_DATA.find((m) => m.id === id) || MODULES_DATA[0];

  const allSpecies = SPECIES_DATA;

  return (
    <div className="pb-4">
      {/* Header image */}
      <div className="relative h-48">
        <ImageWithFallback src={mod.image} alt={mod.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <button
          onClick={() => navigate("/home")}
          className="absolute top-3 left-3 w-8 h-8 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-white" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">{mod.icon}</span>
            <h1 className="text-white" style={{ fontSize: "1.4rem", fontWeight: 800 }}>
              {mod.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="px-4 mt-4">
        <p className="text-muted-foreground" style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>
          {mod.description}
        </p>
      </div>

      {/* Progress */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-[#1a4a2e]/5">
          <div className="flex items-center justify-between mb-2">
            <p style={{ fontSize: "0.85rem", fontWeight: 600 }} className="text-[#1a4a2e]">
              Progresso do Módulo
            </p>
            <p style={{ fontSize: "0.8rem", fontWeight: 700 }} className="text-[#4caf50]">
              {mod.completedPhases}/{mod.totalPhases} fases
            </p>
          </div>
          <div className="w-full h-3 bg-[#e8f5e9] rounded-full">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${mod.progress}%` }}
              transition={{ duration: 0.8 }}
              className="h-full bg-gradient-to-r from-[#4caf50] to-[#1a4a2e] rounded-full"
            />
          </div>
        </div>
      </div>

      {/* Play button */}
      <div className="px-4 mt-4">
        <button
          onClick={() => navigate("/game/match")}
          className="w-full py-4 bg-gradient-to-r from-[#4caf50] to-[#1a4a2e] text-white rounded-xl flex items-center justify-center gap-3 shadow-lg active:scale-[0.98] transition-transform"
        >
          <Play className="w-6 h-6 fill-white" />
          <span style={{ fontSize: "1.1rem", fontWeight: 700 }}>Jogar</span>
        </button>
      </div>

      {/* Species discovered */}
      <div className="px-4 mt-5">
        <h3 style={{ fontSize: "0.95rem", fontWeight: 700 }} className="text-[#1a4a2e] mb-3">
          Espécies Descobertas
        </h3>
        <div className="grid grid-cols-4 gap-3">
          {allSpecies.map((sp) => (
            <div key={sp.id} className="flex flex-col items-center gap-1">
              <div
                className={`w-16 h-16 rounded-2xl overflow-hidden border-2 ${
                  sp.unlocked ? "border-[#4caf50]" : "border-gray-200"
                } relative`}
              >
                <ImageWithFallback
                  src={sp.image}
                  alt={sp.name}
                  className={`w-full h-full object-cover ${!sp.unlocked ? "blur-sm grayscale" : ""}`}
                />
                {!sp.unlocked && (
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-white/80" />
                  </div>
                )}
              </div>
              <p
                className={sp.unlocked ? "text-[#1a4a2e]" : "text-gray-400"}
                style={{ fontSize: "0.6rem", fontWeight: 600, textAlign: "center" }}
              >
                {sp.unlocked ? sp.name : "???"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
