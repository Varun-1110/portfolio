// ============ EDIT YOUR CONTENT HERE ============
export const GITHUB = "https://github.com/Varun-1110";

export const ROLES = [
  "Data Science Graduate",
  "ML & Forecasting Enthusiast",
  "Dashboard Builder",
  "Python Developer",
];

export const STATS: { value: string; label: string }[] = [
  { value: "5+", label: "Projects built" },
  { value: "3,049", label: "SKUs forecast" },
  { value: "2.16", label: "Best RMSE (M5)" },
  { value: "6", label: "Models benchmarked" },
];

export interface Project {
  id: string;
  title: string;
  group: "Machine Learning" | "Analytics";
  category: string;
  badge?: string;
  summary: string;
  highlights: string[];
  metrics?: { value: string; label: string }[];
  tags: string[];
  repo: string;
  problem: string;
  built: string[];
  outcome: string;
}

export const PROJECTS: Project[] = [
  {
    id: "retail",
    title: "Enterprise Retail Intelligence Platform",
    group: "Machine Learning",
    category: "Demand Forecasting",
    badge: "FLAGSHIP",
    summary:
      "A production-style forecasting and inventory decision system built on Walmart’s M5 dataset. It predicts SKU-level demand and tells a planner where stockouts and overstock are likely to happen.",
    highlights: [
      "Forecasts daily unit demand across 3,049 SKUs, 3 categories and 7 departments for Store CA_1.",
      "Captures real retail drivers: lags, rolling trends, 4 event tiers, SNAP payment cycles and price elasticity.",
      "Turns each prediction into action: confidence interval, projected revenue, safety stock and a risk label.",
    ],
    metrics: [
      { value: "2.1586", label: "RMSE" },
      { value: "< 5 ms", label: "Inference" },
      { value: "5.8M", label: "DB rows" },
      { value: "16", label: "API endpoints" },
    ],
    tags: ["LightGBM", "Starlette", "Uvicorn", "Streamlit", "Plotly", "SQLite", "Pandas"],
    repo: GITHUB + "/Enterprise-Retail-Intelligence-Platform",
    problem:
      "Retailers lose money in two directions: empty shelves when demand spikes, and cash locked in overstock when it does not. SKU-level demand is noisy and shaped by promotions, holidays, SNAP benefit days and price changes.",
    built: [
      "Engineered lag features (28, 35, 42, 56 days), rolling means (7, 14, 28) and rolling volatility from 5.8M rows in a cached SQLite engine.",
      "Benchmarked six models. LightGBM beat XGBoost, CatBoost, an ensemble, an LSTM and linear regression on RMSE and was the fastest to serve.",
      "Split the system into a Starlette REST API and a Streamlit dashboard. The UI falls back to local service logic if the API is down, so users never see an error screen.",
    ],
    outcome:
      "LightGBM reached RMSE 2.1586 and MAE 1.1331 with inference under 5 ms. One API call returns the forecast, confidence band, recommended inventory and a Stockout / Optimal / Overstock classification.",
  },
  {
    id: "stock",
    title: "Data-Driven Stock Analysis",
    group: "Analytics",
    category: "Financial Analytics",
    summary:
      "An equity screening pipeline that ranks stocks by return, risk and sector, so investors can compare opportunities without scanning hundreds of charts.",
    highlights: [
      "Ranks the top 5 gainers and losers and cumulative returns over the full period.",
      "Flags the 10 most volatile stocks to expose the risk behind strong returns.",
      "Builds sector comparisons and correlation heatmaps to show diversification.",
    ],
    tags: ["Python", "Pandas", "SQLite", "Streamlit", "Correlation"],
    repo: GITHUB + "/DS_Data-Driven-Stock-Analysis",
    problem:
      "Raw price history is hard to act on. Investors need to know who is winning, who is risky, and which holdings move together.",
    built: [
      "Loaded price and sector data into SQLite and computed returns, volatility and correlations with Pandas.",
      "Exported ranked tables for gainers, losers, cumulative return and volatility.",
      "Surfaced the findings through an interactive app (app.py).",
    ],
    outcome:
      "A reusable screening workflow that answers three questions fast: what performed best, what was riskiest, and what moves together.",
  },
  {
    id: "crypto",
    title: "CryptoCast: Bitcoin Price Forecasting",
    group: "Machine Learning",
    category: "Time-Series Forecasting",
    summary:
      "A forecasting study that predicts Bitcoin prices over several horizons at once, because a next-day view and a next-month view need different answers.",
    highlights: [
      "Multi-horizon output instead of a single next-step guess.",
      "Full workflow: exploration, preprocessing, modeling experiments and comparison.",
      "Packaged in an app so forecasts can be viewed without opening a notebook.",
    ],
    tags: ["Time Series", "scikit-learn", "Jupyter", "Python"],
    repo: GITHUB + "/DS_CryptoCast-Multi-Horizon-Bitcoin-Price-Forecasting",
    problem:
      "Bitcoin is highly volatile and accuracy usually drops as the forecast reaches further out. A single-horizon model hides that.",
    built: [
      "Explored the historical Bitcoin dataset and engineered time-based features.",
      "Trained and compared models for each forecast horizon.",
      "Wrapped the results in app.py for interactive viewing.",
    ],
    outcome:
      "A clear picture of how forecast quality changes with horizon, delivered through an app instead of a static notebook.",
  },
  {
    id: "calorie",
    title: "Calorie Burn Prediction",
    group: "Machine Learning",
    category: "Regression · Health Data",
    summary:
      "A regression model that estimates calories burned from Fitbit activity data, turning raw tracker numbers into one useful insight.",
    highlights: [
      "Learns the link between steps, distance, activity intensity and calories burned.",
      "Three notebooks document exploration, preprocessing and model iterations.",
      "Serves predictions through an interactive app.",
    ],
    tags: ["Regression", "Fitbit", "scikit-learn", "Seaborn"],
    repo: GITHUB + "/Calorie-Burn-Prediction",
    problem:
      "Wearables record dozens of metrics, but users want one answer: how much did I burn, and what drove it?",
    built: [
      "Cleaned and explored the Fitbit dataset to find the strongest drivers.",
      "Trained and evaluated regression models across notebook iterations.",
      "Built app.py so anyone can enter activity values and get an estimate.",
    ],
    outcome: "An end-to-end path from tracker data to a usable calorie estimator.",
  },
  {
    id: "eats",
    title: "Uber Eats Bangalore Restaurant Intelligence",
    group: "Analytics",
    category: "Business Analytics",
    summary:
      "A decision-support analysis of Bangalore’s food delivery market showing which cuisines, prices and locations deserve a restaurant owner’s attention.",
    highlights: [
      "Combines CSV, JSON order records and a SQLite database into one analysis.",
      "Looks at ratings, pricing, cuisine demand and location patterns.",
      "Delivers insights through an app built for decisions, not just charts.",
    ],
    tags: ["SQLite", "JSON", "Pandas", "Seaborn", "Streamlit"],
    repo: GITHUB + "/DS_Uber-Eats-Bangalore-Restaurant-Intelligence-Decision",
    problem:
      "Restaurant owners often pick cuisines, prices and locations by instinct. Delivery data can show where demand and gaps really are.",
    built: [
      "Merged tabular, JSON and database sources into a consistent dataset.",
      "Ran exploratory analysis on ratings, prices, cuisines and areas.",
      "Presented decision insights in app.py.",
    ],
    outcome:
      "A data-backed view of the Bangalore market that supports concrete choices about what to serve, charge and where.",
  },
];

export const BENCH: { name: string; rmse: number; best?: boolean }[] = [
  { name: "LightGBM", rmse: 2.1586, best: true },
  { name: "XGBoost", rmse: 2.1609 },
  { name: "Ensemble", rmse: 2.1615 },
  { name: "CatBoost", rmse: 2.1709 },
  { name: "LSTM", rmse: 2.2409 },
  { name: "Linear (baseline)", rmse: 2.2552 },
];

export const SKILLS: { title: string; items: [string, number][] }[] = [
  { title: "Languages & Data", items: [["Python", 90], ["SQL / SQLite", 82], ["Pandas & NumPy", 88]] },
  { title: "Machine Learning", items: [["LightGBM / XGBoost", 80], ["scikit-learn", 85], ["Time-Series Forecasting", 78]] },
  { title: "Apps & Visualization", items: [["Streamlit", 88], ["Plotly / Matplotlib", 84], ["REST APIs (Starlette)", 72]] },
];
