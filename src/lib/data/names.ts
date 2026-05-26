// Locale-aware first/last name pools, keyed by ISO country code.
// Falls back to a generic Western pool.

type Pool = { first: string[]; last: string[] };

export const NAMES: Record<string, Pool> = {
  US: {
    first: ["Ash", "Mira", "Leo", "Zara", "Kai", "Iris", "Theo", "Jade", "Noah", "Ava", "Eli", "Mia"],
    last: ["Morgan", "Reyes", "Cole", "Hart", "Vega", "Bauer", "Walker", "Foster", "Hayes", "Nguyen"],
  },
  GB: {
    first: ["Oliver", "Amelia", "Jack", "Isla", "Harry", "Emily", "George", "Sophie", "Henry"],
    last: ["Smith", "Jones", "Brown", "Taylor", "Wilson", "Davies", "Evans", "Wright"],
  },
  DE: {
    first: ["Lukas", "Hanna", "Felix", "Lea", "Jonas", "Mia", "Tim", "Sophie", "Niklas"],
    last: ["Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Bauer", "Wagner"],
  },
  FR: {
    first: ["Lucas", "Emma", "Hugo", "Léa", "Louis", "Chloé", "Jules", "Manon", "Adam"],
    last: ["Martin", "Bernard", "Dubois", "Thomas", "Robert", "Petit", "Durand"],
  },
  JP: {
    first: ["Haruto", "Yui", "Sota", "Aoi", "Ren", "Hina", "Yuki", "Mei", "Kai"],
    last: ["Sato", "Suzuki", "Takahashi", "Tanaka", "Watanabe", "Ito", "Yamamoto"],
  },
  PK: {
    first: ["Ahmed", "Ayesha", "Hassan", "Fatima", "Ali", "Zainab", "Bilal", "Sara", "Hamza", "Maryam"],
    last: ["Khan", "Malik", "Ahmed", "Hussain", "Sheikh", "Butt", "Chaudhry", "Raza"],
  },
  IN: {
    first: ["Aarav", "Diya", "Arjun", "Ananya", "Vihaan", "Saanvi", "Ishaan", "Aisha"],
    last: ["Sharma", "Verma", "Patel", "Singh", "Kumar", "Reddy", "Gupta", "Mehta"],
  },
  AE: {
    first: ["Mohammed", "Layla", "Omar", "Noor", "Khalid", "Maryam", "Yusuf", "Aaliyah"],
    last: ["Al Maktoum", "Al Nahyan", "Al Falasi", "Al Suwaidi", "Al Marri"],
  },
  CA: {
    first: ["Liam", "Olivia", "Noah", "Charlotte", "Ethan", "Emma", "Oliver", "Ava"],
    last: ["Tremblay", "Roy", "Gagnon", "Smith", "Brown", "MacDonald", "Lee"],
  },
  AU: {
    first: ["Oliver", "Charlotte", "William", "Olivia", "Jack", "Ava", "Noah", "Mia"],
    last: ["Smith", "Wilson", "Anderson", "Taylor", "Walker", "White", "Harris"],
  },
  NL: {
    first: ["Daan", "Emma", "Sem", "Tess", "Lucas", "Sophie", "Levi", "Lieke"],
    last: ["de Jong", "Jansen", "de Vries", "van den Berg", "van Dijk", "Bakker"],
  },
  ES: {
    first: ["Lucas", "Lucía", "Hugo", "Sofía", "Mateo", "Martina", "Leo", "Valentina"],
    last: ["García", "Rodríguez", "Martínez", "López", "Sánchez", "Pérez"],
  },
  IT: {
    first: ["Leonardo", "Sofia", "Francesco", "Aurora", "Lorenzo", "Giulia", "Alessandro"],
    last: ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano"],
  },
  BR: {
    first: ["Miguel", "Helena", "Arthur", "Alice", "Heitor", "Laura", "Bernardo"],
    last: ["Silva", "Santos", "Oliveira", "Souza", "Lima", "Pereira"],
  },
  SG: {
    first: ["Wei", "Mei", "Jing", "Hui", "Aarav", "Priya", "Aisyah", "Faiz"],
    last: ["Tan", "Lim", "Lee", "Ng", "Wong", "Singh", "Kumar", "Bin Abdullah"],
  },
  TR: {
    first: ["Yusuf", "Zeynep", "Mehmet", "Elif", "Ahmet", "Ayşe", "Mustafa", "Defne"],
    last: ["Yılmaz", "Kaya", "Demir", "Çelik", "Şahin", "Yıldız"],
  },
  SA: {
    first: ["Mohammed", "Sarah", "Abdullah", "Fatimah", "Khalid", "Noura", "Omar"],
    last: ["Al Saud", "Al Qahtani", "Al Otaibi", "Al Ghamdi", "Al Harbi"],
  },
  MX: {
    first: ["Santiago", "Sofía", "Mateo", "Camila", "Diego", "Valentina", "Leonardo"],
    last: ["Hernández", "García", "Martínez", "López", "González", "Rodríguez"],
  },
};

export const getNamePool = (code: string): Pool =>
  NAMES[code] || NAMES.US;
