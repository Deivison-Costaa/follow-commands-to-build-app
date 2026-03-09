import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Zap, MapPin } from "lucide-react";
import { MODULES_DATA } from "./data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      {/* Daily Challenge Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-4 mt-3 p-3 bg-gradient-to-r from-[#f5a623] to-[#ff8f00] rounded-xl flex items-center gap-3 shadow-md cursor-pointer active:scale-[0.98] transition-transform"
        onClick={() => navigate("/game/identify")}
      >
        <div className="w-10 h-10 bg-white/25 rounded-full flex items-center justify-center">
          <Zap className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-white" style={{ fontSize: "0.85rem", fontWeight: 700 }}>
            Desafio Diário Disponível!
          </p>
          <p className="text-white/80" style={{ fontSize: "0.7rem" }}>
            Identifique 4 espécies e ganhe 100 EcoCoins
          </p>
        </div>
        <span className="text-2xl">🎯</span>
      </motion.div>

      {/* Map Section */}
      <div className="px-4 mt-4">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-4 h-4 text-[#1a4a2e]" />
          <h2 style={{ fontSize: "1rem", fontWeight: 700 }} className="text-[#1a4a2e]">
            Mapa de Ecossistemas
          </h2>
        </div>
        <p className="text-muted-foreground mb-4" style={{ fontSize: "0.8rem" }}>
          Explore os ecossistemas de João Pessoa
        </p>
      </div>

      {/* Interactive Map - Styled regions */}
      <div className="px-4 grid grid-cols-2 gap-3">
        {MODULES_DATA.map((mod, i) => (
          <motion.div
            key={mod.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => navigate(`/module/${mod.id}`)}
            className="relative rounded-2xl overflow-hidden shadow-md cursor-pointer active:scale-[0.97] transition-transform"
            style={{ aspectRatio: i === 0 ? "1" : i === 1 ? "1/1.15" : i === 2 ? "1/1.15" : "1" }}
          >
            <ImageWithFallback
              src={mod.image}
              alt={mod.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <span className="text-2xl mb-1 block">{mod.icon}</span>
              <p className="text-white" style={{ fontSize: "0.8rem", fontWeight: 700, lineHeight: 1.2 }}>
                {mod.title}
              </p>
              {mod.progress > 0 && (
                <div className="mt-1.5">
                  <div className="w-full h-1.5 bg-white/30 rounded-full">
                    <div
                      className="h-full bg-[#4caf50] rounded-full"
                      style={{ width: `${mod.progress}%` }}
                    />
                  </div>
                  <p className="text-white/70 mt-0.5" style={{ fontSize: "0.6rem" }}>
                    {mod.progress}% completo
                  </p>
                </div>
              )}
              {mod.progress === 0 && (
                <div className="mt-1 bg-white/20 rounded-full px-2 py-0.5 inline-block">
                  <p className="text-white/80" style={{ fontSize: "0.6rem", fontWeight: 600 }}>
                    Novo
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Stats row */}
      <div className="px-4 mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Espécies", value: "3/12", icon: "🦜" },
          { label: "Dias Seguidos", value: "5", icon: "🔥" },
          { label: "Módulos", value: "1/4", icon: "📚" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-xl p-3 text-center shadow-sm border border-[#1a4a2e]/5"
          >
            <span className="text-xl">{stat.icon}</span>
            <p className="text-[#1a4a2e] mt-1" style={{ fontSize: "1rem", fontWeight: 700 }}>
              {stat.value}
            </p>
            <p className="text-muted-foreground" style={{ fontSize: "0.65rem" }}>
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
