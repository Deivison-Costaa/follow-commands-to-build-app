import { useNavigate, useLocation } from "react-router";
import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { SPECIES_DATA } from "./data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function MicroContentCard() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { score?: number; stars?: number } | null;

  // Pick a random unlocked species to show
  const species = SPECIES_DATA.filter((s) => s.unlocked)[
    Math.floor(Math.random() * SPECIES_DATA.filter((s) => s.unlocked).length)
  ] || SPECIES_DATA[0];

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#1a4a2e] to-[#2d6a4f] items-center justify-center px-5">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", duration: 0.8 }}
        className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-sm"
      >
        {/* Species image */}
        <div className="relative h-52">
          <ImageWithFallback
            src={species.image}
            alt={species.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
            className="absolute top-3 right-3 bg-[#4caf50] text-white px-3 py-1 rounded-full"
            style={{ fontSize: "0.7rem", fontWeight: 700 }}
          >
            Espécie Salva! 🎉
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h2 style={{ fontSize: "1.3rem", fontWeight: 800 }} className="text-[#1a4a2e]">
            {species.name}
          </h2>
          <p className="text-[#4caf50] italic" style={{ fontSize: "0.8rem" }}>
            {species.scientificName}
          </p>

          <p className="text-gray-600 mt-3" style={{ fontSize: "0.85rem", lineHeight: 1.6 }}>
            {species.description}
          </p>

          <div className="flex items-start gap-2 mt-3 bg-[#e8f5e9] rounded-lg p-3">
            <MapPin className="w-4 h-4 text-[#1a4a2e] mt-0.5 shrink-0" />
            <p className="text-[#1a4a2e]" style={{ fontSize: "0.8rem" }}>
              {species.location}
            </p>
          </div>

          <button
            onClick={() =>
              navigate("/result", {
                state: state || { score: 150, stars: 2 },
              })
            }
            className="w-full mt-5 py-3.5 bg-gradient-to-r from-[#4caf50] to-[#1a4a2e] text-white rounded-xl active:scale-[0.98] transition-transform"
            style={{ fontWeight: 700 }}
          >
            Continuar
          </button>
        </div>
      </motion.div>
    </div>
  );
}
