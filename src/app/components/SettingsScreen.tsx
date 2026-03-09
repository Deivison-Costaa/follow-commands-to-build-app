import { useNavigate } from "react-router";
import { useState } from "react";
import {
  ArrowLeft,
  Bell,
  User,
  Accessibility,
  Info,
  Shield,
  ChevronRight,
  LogOut,
  Moon,
} from "lucide-react";

interface SettingItemProps {
  icon: React.ReactNode;
  label: string;
  description?: string;
  toggle?: boolean;
  checked?: boolean;
  onToggle?: () => void;
  onClick?: () => void;
}

function SettingItem({ icon, label, description, toggle, checked, onToggle, onClick }: SettingItemProps) {
  return (
    <button
      onClick={toggle ? onToggle : onClick}
      className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-[#e8f5e9]/50 transition-colors"
    >
      <div className="w-9 h-9 rounded-xl bg-[#e8f5e9] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 text-left">
        <p className="text-[#1a4a2e]" style={{ fontSize: "0.9rem", fontWeight: 600 }}>
          {label}
        </p>
        {description && (
          <p className="text-muted-foreground" style={{ fontSize: "0.7rem" }}>
            {description}
          </p>
        )}
      </div>
      {toggle ? (
        <div
          className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
            checked ? "bg-[#4caf50]" : "bg-gray-300"
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
              checked ? "translate-x-5" : ""
            }`}
          />
        </div>
      ) : (
        <ChevronRight className="w-4 h-4 text-gray-400" />
      )}
    </button>
  );
}

export function SettingsScreen() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [highContrast, setHighContrast] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 bg-[#1a4a2e]">
        <button
          onClick={() => navigate(-1)}
          className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center"
        >
          <ArrowLeft className="w-4 h-4 text-white" />
        </button>
        <h1 className="text-white" style={{ fontSize: "1.1rem", fontWeight: 700 }}>
          Configurações
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Notifications */}
        <div className="mt-2">
          <p className="px-4 py-2 text-muted-foreground" style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Notificações
          </p>
          <SettingItem
            icon={<Bell className="w-4 h-4 text-[#1a4a2e]" />}
            label="Notificações Push"
            description="Receba lembretes de desafios diários"
            toggle
            checked={notifications}
            onToggle={() => setNotifications(!notifications)}
          />
        </div>

        {/* Account */}
        <div className="mt-2">
          <p className="px-4 py-2 text-muted-foreground" style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Conta
          </p>
          <SettingItem
            icon={<User className="w-4 h-4 text-[#1a4a2e]" />}
            label="Editar Perfil"
            description="Nome, e-mail, avatar"
          />
          <SettingItem
            icon={<Shield className="w-4 h-4 text-[#1a4a2e]" />}
            label="Trocar Senha"
          />
        </div>

        {/* Accessibility */}
        <div className="mt-2">
          <p className="px-4 py-2 text-muted-foreground" style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Acessibilidade
          </p>
          <SettingItem
            icon={<Accessibility className="w-4 h-4 text-[#1a4a2e]" />}
            label="Fonte Grande"
            toggle
            checked={largeFont}
            onToggle={() => setLargeFont(!largeFont)}
          />
          <SettingItem
            icon={<Moon className="w-4 h-4 text-[#1a4a2e]" />}
            label="Alto Contraste"
            toggle
            checked={highContrast}
            onToggle={() => setHighContrast(!highContrast)}
          />
        </div>

        {/* About */}
        <div className="mt-2">
          <p className="px-4 py-2 text-muted-foreground" style={{ fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Sobre
          </p>
          <SettingItem
            icon={<Info className="w-4 h-4 text-[#1a4a2e]" />}
            label="Sobre o App"
            description="EcoJP v1.0.0"
          />
          <SettingItem
            icon={<Shield className="w-4 h-4 text-[#1a4a2e]" />}
            label="Política de Privacidade"
          />
        </div>

        {/* Logout */}
        <div className="px-4 mt-6 mb-6">
          <button
            onClick={() => navigate("/")}
            className="w-full py-3 bg-red-50 text-red-500 rounded-xl flex items-center justify-center gap-2 border border-red-100"
            style={{ fontWeight: 600 }}
          >
            <LogOut className="w-4 h-4" />
            Desconectar
          </button>
        </div>
      </div>
    </div>
  );
}
