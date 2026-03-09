export const IMAGES = {
  forest: "https://images.unsplash.com/photo-1647971447727-908f06b97aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGZvcmVzdCUyMEJyYXppbCUyMEF0bGFudGljfGVufDF8fHx8MTc3MzA5NzYxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  beach: "https://images.unsplash.com/photo-1764864774686-75d668deb934?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwY29hc3QlMjBCcmF6aWx8ZW58MXx8fHwxNzczMDk3NjE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  turtle: "https://images.unsplash.com/photo-1551290465-0ac783e20542?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWElMjB0dXJ0bGUlMjBvY2VhbiUyMHdpbGRsaWZlfGVufDF8fHx8MTc3MzA4NDE4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  toucan: "https://images.unsplash.com/photo-1699388423083-91ea640a9af8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b3VjYW4lMjB0cm9waWNhbCUyMGJpcmQlMjBjb2xvcmZ1bHxlbnwxfHx8fDE3NzMwOTc2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  recycling: "https://images.unsplash.com/photo-1771172195332-3bc9ded9f3b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjBzdXN0YWluYWJpbGl0eSUyMGdyZWVufGVufDF8fHx8MTc3MzA5NzYxN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  marmoset: "https://images.unsplash.com/photo-1767453066525-9f6c81516031?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJtb3NldCUyMHNtYWxsJTIwbW9ua2V5JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzczMDk3NjIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  mangrove: "https://images.unsplash.com/photo-1766981935795-b1270efc9c47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW5ncm92ZSUyMGZvcmVzdCUyMHdhdGVyJTIwdHJvcGljYWx8ZW58MXx8fHwxNzczMDk3NjIwfDA&ixlib=rb-4.1.0&q=80&w=1080",
  hawk: "https://images.unsplash.com/photo-1679715331825-b5d52d03861d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXdrJTIwcmFwdG9yJTIwYmlyZCUyMGZseWluZ3xlbnwxfHx8fDE3NzMwOTc2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  frog: "https://images.unsplash.com/photo-1760663711111-e9010cb1da5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcm9nJTIwdHJvcGljYWwlMjBhbXBoaWJpYW4lMjBncmVlbnxlbnwxfHx8fDE3NzMwOTc2MjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
};

export interface Module {
  id: string;
  title: string;
  icon: string;
  description: string;
  image: string;
  progress: number;
  totalPhases: number;
  completedPhases: number;
  species: Species[];
  color: string;
}

export interface Species {
  id: string;
  name: string;
  scientificName: string;
  description: string;
  location: string;
  image: string;
  unlocked: boolean;
}

export interface RankingUser {
  id: string;
  name: string;
  avatar: string;
  score: number;
  level: number;
}

export const SPECIES_DATA: Species[] = [
  {
    id: "s1",
    name: "Mico-estrela",
    scientificName: "Callithrix penicillata",
    description: "Pequeno primata encontrado na Mata Atlântica. Se alimenta de insetos, frutas e seiva de árvores. Vive em grupos familiares.",
    location: "Parque Arruda Câmara (Bica), matas urbanas",
    image: IMAGES.marmoset,
    unlocked: true,
  },
  {
    id: "s2",
    name: "Tucano-de-bico-verde",
    scientificName: "Ramphastos dicolorus",
    description: "Ave colorida da Mata Atlântica, com bico grande e verde. Essencial para dispersão de sementes na floresta.",
    location: "Remanescentes de Mata Atlântica de João Pessoa",
    image: IMAGES.toucan,
    unlocked: true,
  },
  {
    id: "s3",
    name: "Tartaruga-de-pente",
    scientificName: "Eretmochelys imbricata",
    description: "Tartaruga marinha criticamente ameaçada. Desova nas praias de João Pessoa entre outubro e março.",
    location: "Praias de Intermares e Cabo Branco",
    image: IMAGES.turtle,
    unlocked: false,
  },
  {
    id: "s4",
    name: "Gavião-carijó",
    scientificName: "Rupornis magnirostris",
    description: "Rapinante comum em áreas urbanas e rurais. Ajuda no controle de roedores e pequenas serpentes.",
    location: "Toda a área urbana de João Pessoa",
    image: IMAGES.hawk,
    unlocked: false,
  },
  {
    id: "s5",
    name: "Perereca-verde",
    scientificName: "Hypsiboas raniceps",
    description: "Anfíbio bioindicador da qualidade da água. Sua presença indica ecossistema saudável.",
    location: "Mata ciliar do Rio Jaguaribe",
    image: IMAGES.frog,
    unlocked: true,
  },
];

export const MODULES_DATA: Module[] = [
  {
    id: "m1",
    title: "Mata Ciliar da Bica",
    icon: "🌳",
    description: "Explore a rica biodiversidade do Parque Arruda Câmara e aprenda sobre a importância da mata ciliar para o equilíbrio dos rios.",
    image: IMAGES.forest,
    progress: 60,
    totalPhases: 5,
    completedPhases: 3,
    species: [SPECIES_DATA[0], SPECIES_DATA[4]],
    color: "#1a4a2e",
  },
  {
    id: "m2",
    title: "Ecossistemas Costeiros",
    icon: "🏖️",
    description: "Descubra a vida marinha e os ecossistemas costeiros das praias de João Pessoa, dos recifes ao mangue.",
    image: IMAGES.beach,
    progress: 20,
    totalPhases: 6,
    completedPhases: 1,
    species: [SPECIES_DATA[2]],
    color: "#0d7377",
  },
  {
    id: "m3",
    title: "Saneamento Urbano",
    icon: "💧",
    description: "Entenda como o saneamento básico afeta os ecossistemas locais e a saúde da população pessoense.",
    image: IMAGES.mangrove,
    progress: 0,
    totalPhases: 4,
    completedPhases: 0,
    species: [],
    color: "#2196F3",
  },
  {
    id: "m4",
    title: "Reciclagem e Resíduos",
    icon: "♻️",
    description: "Aprenda sobre a gestão de resíduos em João Pessoa e como a reciclagem protege os ecossistemas locais.",
    image: IMAGES.recycling,
    progress: 0,
    totalPhases: 4,
    completedPhases: 0,
    species: [],
    color: "#4caf50",
  },
];

export const RANKING_DATA: RankingUser[] = [
  { id: "r1", name: "Ana Beatriz", avatar: "🦜", score: 4850, level: 12 },
  { id: "r2", name: "Pedro Lucas", avatar: "🐢", score: 4200, level: 11 },
  { id: "r3", name: "Maria Clara", avatar: "🦋", score: 3980, level: 10 },
  { id: "r4", name: "João Victor", avatar: "🐒", score: 3750, level: 9 },
  { id: "r5", name: "Larissa", avatar: "🦎", score: 3500, level: 9 },
  { id: "r6", name: "Gabriel", avatar: "🐸", score: 3200, level: 8 },
  { id: "r7", name: "Isabela", avatar: "🦅", score: 2900, level: 7 },
  { id: "r8", name: "Lucas", avatar: "🐍", score: 2650, level: 7 },
  { id: "r9", name: "Fernanda", avatar: "🦀", score: 2400, level: 6 },
  { id: "r10", name: "Rafael", avatar: "🐠", score: 2100, level: 5 },
];

export const USER_PROFILE = {
  name: "Estudante EcoJP",
  avatar: "🐒",
  level: 8,
  ecoCoins: 1250,
  speciesDiscovered: 3,
  totalSpecies: 12,
  modulesCompleted: 1,
  totalModules: 4,
  consecutiveDays: 5,
  badges: [
    { id: "b1", name: "Primeiro Login", icon: "🌱", unlocked: true },
    { id: "b2", name: "5 Dias Seguidos", icon: "🔥", unlocked: true },
    { id: "b3", name: "Mestre da Bica", icon: "🏆", unlocked: false },
    { id: "b4", name: "Guardião do Mar", icon: "🌊", unlocked: false },
    { id: "b5", name: "Eco Herói", icon: "🦸", unlocked: false },
    { id: "b6", name: "Cientista", icon: "🔬", unlocked: true },
  ],
};

export const MATCH_GAME_ITEMS = [
  { id: 1, emoji: "🐒", name: "Mico" },
  { id: 2, emoji: "🦜", name: "Tucano" },
  { id: 3, emoji: "🐢", name: "Tartaruga" },
  { id: 4, emoji: "🐸", name: "Perereca" },
  { id: 5, emoji: "🦅", name: "Gavião" },
  { id: 6, emoji: "🦋", name: "Borboleta" },
];

export const QUIZ_QUESTIONS = [
  {
    id: "q1",
    image: IMAGES.marmoset,
    correctAnswer: "Mico-estrela",
    options: ["Mico-estrela", "Sagui-da-serra", "Macaco-prego", "Bugio"],
  },
  {
    id: "q2",
    image: IMAGES.toucan,
    correctAnswer: "Tucano-de-bico-verde",
    options: ["Arara-azul", "Tucano-de-bico-verde", "Papagaio", "Sabiá"],
  },
  {
    id: "q3",
    image: IMAGES.turtle,
    correctAnswer: "Tartaruga-de-pente",
    options: ["Tartaruga-verde", "Tartaruga-de-pente", "Tartaruga-oliva", "Tartaruga-cabeçuda"],
  },
  {
    id: "q4",
    image: IMAGES.frog,
    correctAnswer: "Perereca-verde",
    options: ["Sapo-cururu", "Rã-touro", "Perereca-verde", "Sapo-flecha"],
  },
];
