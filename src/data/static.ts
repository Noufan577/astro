// ─── COLOUR TOKENS ────────────────────────────────────────────────────────────
export const CYAN      = "#00F5FF";
export const GOLD      = "#FFB700";
export const PLASMA    = "#8B5CF6";
export const VOID      = "#03030A";
export const STARWHITE = "#F0F4FF";
export const COMET     = "#6B7A99";

// ─── BADGE CONFIG ─────────────────────────────────────────────────────────────
export const BADGE: Record<string, { color: string; border: string; bg: string }> = {
  stargazing:  { color: "#00F5FF",  border: "rgba(0,245,255,0.3)",   bg: "rgba(0,245,255,0.07)"   },
  workshop:    { color: "#FFB700",  border: "rgba(255,183,0,0.3)",   bg: "rgba(255,183,0,0.07)"   },
  seminar:     { color: "#8B5CF6",  border: "rgba(139,92,246,0.3)",  bg: "rgba(139,92,246,0.07)"  },
  competition: { color: "#ff6b6b",  border: "rgba(255,107,107,0.3)", bg: "rgba(255,107,107,0.07)" },
};

// ─── STATS ────────────────────────────────────────────────────────────────────
export const STATS_DATA = [
  { icon: "🔭", num: 142, label: "Active Members"  },
  { icon: "🌠", num: 38,  label: "Events Hosted"   },
  { icon: "📸", num: 214, label: "Astrophotos"      },
  { icon: "🏆", num: 6,   label: "Awards Won"       },
];

// ─── EVENTS ───────────────────────────────────────────────────────────────────
export const EVENTS_DATA = [
  { day:"14", month:"Jun", type:"stargazing", featured:true,
    title:"Perseid Meteor Shower Night",
    desc:"Join us for the peak of the Perseid meteor shower. Expected 100+ meteors/hour. Bring your sleeping bags — this will be a night to remember.",
    location:"College Rooftop Observatory", countdown:"12 days away" },
  { day:"22", month:"Jun", type:"workshop",
    title:"Astrophotography Masterclass",
    desc:"Learn to capture deep-sky objects using a DSLR. Covers ISO, stacking, and post-processing in Siril.",
    location:"Physics Lab 204", countdown:"20 days away" },
  { day:"05", month:"Jul", type:"seminar",
    title:"Black Holes — Beyond the Event Horizon",
    desc:"Prof. Ramesh Nair dives into black hole physics, Hawking radiation, and what the Event Horizon Telescope really saw.",
    location:"Seminar Hall A", countdown:"33 days away" },
  { day:"18", month:"Jul", type:"competition",
    title:"Inter-College Space Quiz 2025",
    desc:"Battle 10 college teams in this year's annual space trivia championship. Register your 3-member team now.",
    location:"Main Auditorium", countdown:"46 days away" },
  { day:"02", month:"Aug", type:"stargazing",
    title:"Saturn at Opposition Observation",
    desc:"Saturn reaches its closest point to Earth. We'll run 4 telescopes simultaneously. Perfect ring visibility guaranteed.",
    location:"College Ground (North Wing)", countdown:"61 days away" },
  { day:"15", month:"Aug", type:"workshop",
    title:"Build Your Own Refracting Telescope",
    desc:"Grind and assemble your own 60mm refractor to take home. Materials provided — seats very limited.",
    location:"Workshop Block B", countdown:"74 days away" },
];

// ─── NEWS ─────────────────────────────────────────────────────────────────────
export const NEWS_DATA = [
  { icon:"🌌", cat:"Deep Sky",
    title:"Sharpest Ever Image of the Pillars of Creation Captured",
    excerpt:"Using JWST's NIRCam, researchers revealed dust columns and infant stars in unprecedented resolution, reshaping our understanding of stellar nurseries.",
    date:"Jun 3, 2025" },
  { icon:"🪐", cat:"Solar System",
    title:"Europa Clipper Detects Water Plumes 300km High",
    excerpt:"The spacecraft recorded towering water vapor eruptions from Europa's surface, strengthening the case for a subsurface ocean and potential habitability.",
    date:"May 28, 2025" },
  { icon:"⭐", cat:"Stellar Physics",
    title:"Magnetar Flare Detected 11 Million Light-Years Away",
    excerpt:"Scientists recorded a fast radio burst-like signal from a magnetar outside our galaxy, providing new clues about the origin of FRBs.",
    date:"May 21, 2025" },
  { icon:"🔴", cat:"Mars Exploration",
    title:"Perseverance Finds Complex Organics in Jezero Crater",
    excerpt:"Aromatic hydrocarbons in ancient lake sediment are the strongest biosignature candidate found on Mars to date.",
    date:"May 14, 2025" },
  { icon:"🌠", cat:"Cosmology",
    title:"Dark Matter Map Covers 300 Million Galaxies",
    excerpt:"The Dark Energy Survey's final release produces the most detailed dark matter distribution ever measured, challenging the standard ΛCDM model.",
    date:"May 7, 2025" },
  { icon:"🛸", cat:"Exoplanets",
    title:"Earth-Sized Planet Found in Habitable Zone 40 Light-Years Away",
    excerpt:"TOI-700e joins nearby potentially habitable worlds, making it a top target for JWST atmospheric study.",
    date:"Apr 30, 2025" },
];

// ─── MEMBERS ──────────────────────────────────────────────────────────────────
export const MEMBERS_DATA = [
  { name:"Arjun Nair",     role:"President",             dept:"Aerospace Engineering, Final Year", av:"AN", col:"rgba(0,245,255,0.15)",   tc:"#00F5FF"   },
  { name:"Priya Menon",    role:"Vice President",         dept:"Physics, Final Year",               av:"PM", col:"rgba(139,92,246,0.15)", tc:"#8B5CF6" },
  { name:"Rahul Krishnan", role:"Lead Astrophotographer", dept:"ECE, 3rd Year",                    av:"RK", col:"rgba(255,183,0,0.12)",  tc:"#FFB700"   },
  { name:"Sneha Thomas",   role:"Events Coordinator",    dept:"Computer Science, 3rd Year",        av:"ST", col:"rgba(0,245,255,0.1)",   tc:"#00F5FF"   },
  { name:"Dev Pillai",     role:"Tech Lead",              dept:"Mechatronics, 2nd Year",            av:"DP", col:"rgba(139,92,246,0.12)", tc:"#8B5CF6" },
  { name:"Kavya Iyer",     role:"Blog Editor",            dept:"Physics, 2nd Year",                 av:"KI", col:"rgba(255,107,107,0.12)",tc:"#ff6b6b" },
  { name:"Arun Suresh",    role:"Telescope Operator",    dept:"Astronomy Minor, 3rd Year",         av:"AS", col:"rgba(255,183,0,0.10)", tc:"#FFB700"   },
  { name:"Meera Vijay",    role:"Outreach Head",          dept:"Maths, Final Year",                 av:"MV", col:"rgba(0,245,255,0.12)",  tc:"#00F5FF"   },
];
