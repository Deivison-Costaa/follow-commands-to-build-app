import { useEffect } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Leaf, TreePine, Waves } from "lucide-react";
import { IMAGES } from "./data";

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/onboarding"), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative h-full w-full overflow-hidden flex items-center justify-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${IMAGES.forest})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a4a2e]/80 via-[#1a4a2e]/70 to-[#1a4a2e]/90" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="w-28 h-28 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30"
        >
          <span className="text-6xl">🌿</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-white tracking-tight" style={{ fontSize: "2.5rem", fontWeight: 800 }}>
            Eco<span className="text-[#f5a623]">JP</span>
          </h1>
          <p className="text-white/80 mt-1" style={{ fontSize: "0.9rem" }}>
            Educação ambiental gamificada
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex gap-6 mt-4"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0 }}
          >
            <TreePine className="w-6 h-6 text-[#4caf50]" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
          >
            <Leaf className="w-6 h-6 text-[#f5a623]" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
          >
            <Waves className="w-6 h-6 text-[#4caf50]" />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2, delay: 1.5 }}
          className="text-white/60 mt-8"
          style={{ fontSize: "0.8rem" }}
        >
          Carregando...
        </motion.p>
      </div>
    </div>
  );
}
