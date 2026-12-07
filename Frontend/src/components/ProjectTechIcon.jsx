import { useState } from "react";

const devicons = {
  "Node.js": "nodejs",
  Express: "express",
  Git: "git",
  "TensorFlow / Keras": "tensorflow",
  MongoDB: "mongodb",
  Pandas: "pandas",
  React: "react",
  TypeScript: "typescript",
  Python: "python",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  SQLAlchemy: "sqlalchemy",
  Vite: "vitejs",
  "MongoDB Atlas": "mongodb",
  Vercel: "vercel",
  PHP: "php",
  MySQL: "mysql",
  HTML: "html5",
  CSS: "css3",
  JavaScript: "javascript",
  "scikit-learn": "scikitlearn",
  Streamlit: "streamlit",
  PyTorch: "pytorch",
  NumPy: "numpy",
  pandas: "pandas",
  pytest: "pytest",
};

const geminiMark = <g fill="#4c78d0"><path d="M12 1.8 14.7 9.3 22.2 12l-7.5 2.7L12 22.2l-2.7-7.5L1.8 12l7.5-2.7L12 1.8Z" /><circle cx="19.5" cy="4.5" r="1.5" fill="#8c68d8" /></g>;

const marks = {
  LangChain: <g fill="none" stroke="#34775a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7a4 4 0 0 1 5.7 0l2.1 2.1a4 4 0 0 1 0 5.7l-1.4 1.4" /><path d="M17 17a4 4 0 0 1-5.7 0l-2.1-2.1a4 4 0 0 1 0-5.7l1.4-1.4" /><path d="m9 15 6-6m-8 1 2 2m7 4-2-2" /></g>,
  LangGraph: <g fill="none" stroke="#1c8b68" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 7 5 5m0 0 5-5m-5 5v6" /><circle cx="7" cy="6" r="2.5" fill="#d9f4e9" /><circle cx="17" cy="6" r="2.5" fill="#d9f4e9" /><circle cx="12" cy="12" r="2.5" fill="#d9f4e9" /><circle cx="12" cy="19" r="2.5" fill="#d9f4e9" /></g>,
  Gemini: geminiMark,
  "Gemini 3.5 Flash-Lite": geminiMark,
  BM25: <g fill="none" stroke="#6875c5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h2m3 0h11M4 11h2m3 0h8M4 17h2m3 0h5" /><circle cx="7.5" cy="5" r="1.5" fill="#dfe4ff" /><circle cx="7.5" cy="11" r="1.5" fill="#dfe4ff" /><circle cx="7.5" cy="17" r="1.5" fill="#dfe4ff" /><path d="m17 16 3 3m-1.5-4.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></g>,
  Render: <path fill="#6c46cc" d="M3 21V11a8 8 0 0 1 8-8h10v5h-9a4 4 0 0 0-4 4v9zm7-10h11l-7 7h-4z" />,
  Neon: <path fill="none" stroke="#00a881" strokeWidth="3" strokeLinejoin="round" d="M3 20V5q0-2 2-2h14q2 0 2 2v14q0 2-2 1l-7-6v6H3Z" />,
  BanglaBERT: <><rect x="1" y="1" width="22" height="22" rx="5" fill="#087a52" /><text x="12" y="18" fill="white" fontSize="18" fontFamily="sans-serif" textAnchor="middle">ব</text></>,
  Transformers: <text x="12" y="20" fontSize="21" textAnchor="middle">🤗</text>,
  XGBoost: <g fill="#247ba0" stroke="#247ba0" strokeWidth="1.8"><path d="M12 5v4L5 14v4m7-9 7 5v4" fill="none" /><circle cx="12" cy="4" r="2.5" /><rect x="2" y="17" width="6" height="4" rx="1" /><rect x="16" y="17" width="6" height="4" rx="1" /></g>,
  SHAP: <><path fill="#ef336e" d="M2 4h10l4 4-4 4H2l4-4z" /><path fill="#1582dd" d="M22 12H12l-4 4 4 4h10l-4-4z" /></>,
  "Computer Vision": <g stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx="12" cy="10" r="4" fill="#0ea5e9" opacity="0.35" /><path d="M8 10c0-2.2 1.8-4 4-4s4 1.8 4 4m-8 4c0 1.1 0.9 2 2 2s2-0.9 2-2m8-2c0 1.1 0.9 2 2 2s2-0.9 2-2" /></g>,
  "Image Processing": <g stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><rect x="3" y="3" width="7" height="7" rx="1" fill="#10b981" opacity="0.25" /><path d="M3 3h7v7H3z" /><rect x="14" y="3" width="7" height="7" rx="1" fill="#10b981" opacity="0.12" /><path d="M14 3h7v7h-7z" /><path d="M10 14l2-2 4 4" /></g>,
  EfficientNet_B0: <g stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx="6" cy="12" r="1.5" fill="#8b5cf6" opacity="0.4" /><circle cx="12" cy="8" r="1.5" fill="#8b5cf6" opacity="0.4" /><circle cx="12" cy="16" r="1.5" fill="#8b5cf6" opacity="0.4" /><circle cx="18" cy="12" r="1.5" fill="#8b5cf6" opacity="0.4" /><path d="M7.5 10.5l4.5-4.5" /><path d="M7.5 13.5l4.5 4.5" /><path d="M13.5 9.5l4.5 4.5" /><path d="M13.5 14.5l4.5-4.5" /></g>,
  "MiniLM-L6-v3": <g stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><rect x="4" y="4" width="7" height="7" rx="1" fill="#059669" opacity="0.25" /><path d="M4 4h7v7H4z" /><rect x="13" y="4" width="7" height="7" rx="1" fill="#059669" opacity="0.12" /><path d="M13 4h7v7h-7z" /><rect x="8.5" y="13" width="7" height="7" rx="1" fill="#059669" opacity="0.18" /><path d="M8.5 13h7v7h-7z" /><path d="M7 10l3 3 6-6" /></g>,
};

export default function ProjectTechIcon({ name, fallback = null }) {
  const [failedSlug, setFailedSlug] = useState(null);
  const slug = devicons[name];
  if (slug && slug !== failedSlug) {
    return (
      <img
        className="project-tech-icon"
        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/${slug}/${slug}-original.svg`}
        width="18"
        height="18"
        alt=""
        loading="lazy"
        onError={() => setFailedSlug(slug)}
      />
    );
  }

  return marks[name] ? (
    <svg className="project-tech-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      {marks[name]}
    </svg>
  ) : fallback;
}
