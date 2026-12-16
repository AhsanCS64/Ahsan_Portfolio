import { projects } from "./portfolio.js";

const skill = (name, level, detail) => ({ name, level, detail });

function applied(name, projectName, detail) {
  const project = projects.find(item => item.name === projectName);
  return { name, level: "Project experience", detail, project };
}

export const skillDomains = [
  {
    id: "data",
    title: "Data science",
    skills: [
      applied("Python", "Detective Rice!", "I prepare a photo of a rice grain for the classifier and rank the three most likely varieties."),
      applied("NumPy", "GameSense", "I use array operations to score games against a player’s preferences without retraining the model."),
      applied("pandas", "GameSense", "I work with Steam play histories to prepare player and game data for recommendations."),
      skill("SQL", "Coursework & practice", "I use joins, filters and aggregations to answer questions across related tables."),
      skill("Power Query", "Coursework", "I clean and reshape source tables before loading them into a report."),
      skill("Power BI", "Coursework", "I build interactive reports to compare measures across categories."),
      skill("Data visualization", "Coursework & practice", "I use Matplotlib and Seaborn to inspect distributions and relationships between variables."),
      skill("Statistics", "Academic study", "I use distributions, correlation and summary statistics to describe patterns in data."),
    ],
  },
  {
    id: "ml",
    title: "Machine learning",
    skills: [
      applied("scikit-learn", "HeadlineGuard BD", "I turn Bangla headlines into TF-IDF features and train a linear SVM to detect clickbait."),
      applied("XGBoost", "MindScope", "I combine five boosted tree models to predict the label recorded in a student survey dataset."),
      applied("SHAP", "MindScope", "I show which survey responses push a model’s prediction higher or lower."),
      applied("Recommender systems", "GameSense", "I use matrix factorization to learn preferences from play histories and recommend similar games."),
      skill("Tree ensembles", "Coursework & practice", "I compare random forests and boosting methods including LightGBM, CatBoost and AdaBoost."),
      skill("Clustering", "Coursework & practice", "I explore how K-means and HDBSCAN group observations by distance or density."),
      skill("Dimensionality reduction", "Coursework & practice", "I use PCA and t-SNE to explore structure in high-dimensional features."),
      skill("Model calibration", "Exploring", "I’m studying how closely predicted probabilities match observed frequencies."),
    ],
  },
  {
    id: "deep",
    title: "Deep learning",
    skills: [
      applied("PyTorch", "AgentAgro", "I classify satellite images tile by tile and use Grad-CAM to see which regions influenced each prediction."),
      skill("TensorFlow & Keras", "Coursework", "I build and train neural networks and compare how different architectures perform."),
      applied("Computer vision", "Detective Rice!", "I use EfficientNet-B0 to identify Bangladeshi rice varieties from close-up photos of individual grains."),
      applied("Grad-CAM", "AgentAgro", "I compare heatmaps with the effects of masking parts of a satellite image to inspect a classifier’s decisions."),
      skill("Neural networks", "Coursework & practice", "I study optimization, regularization and architectures including CNNs, LSTMs and GRUs."),
      applied("Transfer learning", "HeadlineGuard BD", "I fine-tune a pretrained language model for clickbait detection in Bangla news."),
      skill("Contrastive learning", "Research interest", "I study how a model can learn related representations of medical images and the text that describes them."),
    ],
  },
  {
    id: "nlp",
    title: "Language & retrieval",
    skills: [
      applied("BanglaBERT", "HeadlineGuard BD", "I combine a fine-tuned BanglaBERT model with a linear SVM to flag clickbait in Bangla news."),
      applied("TF-IDF", "HeadlineGuard BD", "I represent headlines as sparse vectors that give distinctive words more weight."),
      skill("Transformers & attention", "Coursework & practice", "I study how attention lets a language model interpret words in context."),
      skill("FastText", "Hands-on practice", "I explore word embeddings built from character sequences."),
      applied("BM25", "DocChat", "I rank passages by how well their terms match a question before sending evidence to the model."),
      applied("MiniLM & FAISS", "Paperdesk", "I search sentence embeddings across PDFs to find relevant passages even when the wording differs."),
    ],
  },
  {
    id: "agents",
    title: "AI engineering",
    skills: [
      applied("LangGraph", "DocChat", "I route questions through retrieval, drafting and verification, and withhold answers when the evidence falls short."),
      applied("LangChain", "Math Mage", "I turn math questions into tool calls and show the calculation behind each answer."),
      applied("Gemini", "DocChat", "I use Gemini to check evidence, draft answers and verify claims against source passages."),
      applied("Retrieval-augmented generation", "Paperdesk", "I combine keyword and semantic search to ground generated answers in passages readers can check."),
      skill("Agent workflows", "IBM specialization", "I studied how agents use memory, conditional routing and repeated tool calls to complete multi-step tasks."),
      skill("Responsible AI", "Google AI Essentials", "I studied how to check generated content for errors and bias and protect sensitive information."),
    ],
  },
  {
    id: "software",
    title: "Software engineering",
    skills: [
      applied("React", "MindScope", "I built interactive views for exploring survey data, running predictions and inspecting feature contributions."),
      applied("TypeScript", "CTRx", "I use typed components to build dashboards for tenants, landlords and administrators."),
      applied("JavaScript", "CMR .x", "I build browser interactions for viewing prescriptions and managing medical records."),
      applied("Streamlit", "DocChat", "I built a workspace for uploading documents, asking questions and inspecting the passages behind each answer."),
      applied("FastAPI", "CTRx", "I connect the rental dashboard to a Python backend through API endpoints."),
      applied("PostgreSQL", "CTRx", "I store rental listings and tenant records in a relational database."),
      applied("PHP", "CMR .x", "I connect the medical records interface to patient and prescription data in MySQL."),
      applied("MongoDB", "Khamar Bari", "I use MongoDB Atlas to organize livestock and production records for the farm dashboard."),
      skill("Git & GitHub", "Hands-on practice", "I use branches, commits and repositories to track changes and collaborate on code."),
      skill("Frontend tooling", "Hands-on practice", "I use Vite, React Router and Framer Motion for development, navigation and interactive transitions. I also work with Tailwind CSS and Vercel."),
      skill("Node.js & Express", "Exploring", "I’m learning to build server-side routes and middleware in JavaScript."),
    ],
  },
  {
    id: "research",
    title: "Research methods",
    skills: [
      applied("Model evaluation", "HeadlineGuard BD", "I compare accuracy and clickbait F1 on a held-out test set with and without the article opening."),
      skill("Data validation", "Project experience", "I check for duplicate examples, inconsistent records and overlap between training and evaluation data."),
      skill("Error analysis", "Project experience", "I review misclassified examples and confusion matrices to find recurring mistakes."),
      skill("Literature review", "Academic study", "I compare methods, datasets and limitations across research papers."),
      skill("Experimental design", "Academic study", "I plan controlled comparisons and ablation studies to isolate the effect of individual model components."),
      skill("Reproducibility", "Hands-on practice", "I track model configurations and artifacts so experiments can be repeated."),
      skill("Scientific writing", "Academic study", "I describe research questions, methods, results and limitations."),
    ],
  },
  {
    id: "foundations",
    title: "Computing foundations",
    skills: [
      skill("Data structures & algorithms", "Academic study", "I compare data structures and algorithms in terms of time and memory costs."),
      skill("Operating systems", "Academic study", "My coursework covers processes, threads, scheduling and memory management."),
      skill("Automata theory", "Academic study", "I study formal languages, finite automata and computational models."),
      skill("Numerical methods", "Academic study", "I use approximation techniques to solve numerical problems."),
      skill("Probability & statistics", "Academic study", "I study probability distributions and statistical inference."),
      skill("Linear algebra", "Academic study", "I work with vectors, matrices and transformations used in machine learning."),
      skill("Calculus & differential equations", "Academic study", "I study rates of change and the mathematics of continuous systems."),
    ],
  },
];

export const projectSkills = Object.fromEntries(
  skillDomains.flatMap(domain => domain.skills)
    .filter(item => item.project)
    .map(item => [item.name, item])
);
