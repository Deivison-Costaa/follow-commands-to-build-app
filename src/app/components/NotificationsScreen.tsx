import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Zap, Award, TreePine, Info } from "lucide-react";

const NOTIFICATIONS = [
  {
    id: "n1",
    icon: <Zap className="w-4 h-4 text-[#f5a623]" />,
    bg: "bg-[#f5a623]/10",
    title: "Desafio Diário Disponível!",
    description: "Identifique 4 espécies e ganhe 100 EcoCoins",
    time: "Agora",
    unread: true,
  },
  {
    id: "n2",
    icon: <Award className="w-4 h-4 text-[#4caf50]" />,
    bg: "bg-[#4caf50]/10",
    title: "Nova conquista desbloqueada!",
    description: "Você completou 5 dias seguidos de acesso",
    time: "1h atrás",
    unread: true,
  },
  {
    id: "n3",
    icon: <TreePine className="w-4 h-4 text-[#1a4a2e]" />,
    bg: "bg-[#1a4a2e]/10",
    title: "Novo módulo disponível",
    description: "Explore o módulo Saneamento Urbano",
    time: "3h atrás",
    unread: false,
  },
  {
    id: "n4",
    icon: <Info className="w-4 h-4 text-[#2196F3]" />,
    bg: "bg-[#2196F3]/10",
    title: "Dica ecológica",
    description: "Sabia que João Pessoa tem mais de 7km de recifes?",
    time: "Ontem",
    unread: false,
  },
];

export function NotificationsScreen() {
  const navigate = useNavigate();

  return (
    <div className="pb-4">
      <div className="px-4 pt-3 mb-3">
        <h1 style={{ fontSize: "1.2rem", fontWeight: 800 }} className="text-[#1a4a2e]">
          Notificações
        </h1>
      </div>

      <div className="px-4 space-y-2">
        {NOTIFICATIONS.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => {
              if (notif.id === "n1") navigate("/game/identify");
            }}
            className={`bg-white rounded-xl p-4 flex gap-3 shadow-sm border cursor-pointer active:scale-[0.99] transition-transform ${
              notif.unread ? "border-[#4caf50]/20" : "border-[#1a4a2e]/5"
            }`}
          >
            <div className={`w-9 h-9 rounded-xl ${notif.bg} flex items-center justify-center shrink-0`}>
              {notif.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className="text-[#1a4a2e]" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  {notif.title}
                </p>
                {notif.unread && <div className="w-2 h-2 rounded-full bg-[#4caf50] shrink-0 mt-1.5" />}
              </div>
              <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>
                {notif.description}
              </p>
              <p className="text-muted-foreground/60 mt-1" style={{ fontSize: "0.65rem" }}>
                {notif.time}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
