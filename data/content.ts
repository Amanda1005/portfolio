export const site = {
  name: "Amanda",
  // 出現在瀏覽器分頁與搜尋結果
  title: "Amanda — Risk & Financial Crime Analytics",
  description:
    "Portfolio of risk analytics and financial crime detection work, Sydney.",
};

export const hero = {
  // 一行定位。寫你做什麼，不要寫形容詞。
  headline: "Risk analytics and financial crime detection.",
  // 兩到三句。誰、擅長什麼、想做什麼。
  intro:
    "Master of Data Science and Innovation, UTS Sydney. I build detection and scoring systems for financial crime and credit risk — sanctions screening, scam detection, and customer risk models aligned to a risk-based approach.",
  // 開放求職狀態。不找工作時把這行設成 null。
  availability: "Open to risk and data analyst roles in Sydney",
  links: {
    email: "nianyaweng@gmail.com",
    linkedin: "https://www.linkedin.com/in/amandatw/",
    github: "https://github.com/Amanda1005",
    resume: "/resume.pdf", // 把 PDF 放進 public/resume.pdf
  },
};

// 三到五個關鍵數字。沒有數字就先留空陣列 []，不要放假的。
export const figures = [
  { value: "TODO", label: "transactions analysed" },
  { value: "TODO", label: "detection precision" },
  { value: "TODO", label: "models validated" },
];

// 你的核心能力。三到四塊，每塊兩三個具體項目。
export const focus = [
  {
    title: "Financial crime detection",
    items: ["Sanctions and PEP screening", "Scam and fraud detection", "Alert triage design"],
  },
  {
    title: "Credit and customer risk",
    items: ["Default probability models", "Customer risk scoring", "Segmentation"],
  },
  {
    title: "Model validation",
    items: ["Threshold selection", "False positive cost analysis", "Explainability for reviewers"],
  },
  {
    title: "Data engineering",
    items: ["Python and SQL pipelines", "Large-scale transaction data", "Dashboards"],
  },
];

// ============================================================
// 主要專案 — 風險 / 金融犯罪。放三到四個，這是招募方會看的。
// tier 控制右上角的標示顏色：'signal' 會用琥珀色，其他留空。
// ============================================================
export const primaryProjects = [
  {
    name: "TODO 專案名稱",
    tags: ["AML", "Python", "Fuzzy matching"],
    tier: "signal",
    // 一句話講「要解決什麼問題」，不是講你用了什麼技術。
    problem:
      "TODO：這個專案在解什麼問題？例如「合規團隊要在每天數千筆新客戶中找出制裁名單與 PEP 命中，但姓名拼寫不一致讓精確比對失效。」",
    // 三到五條結果。每條盡量帶數字。
    results: [
      "TODO：做法與結果，帶數字",
      "TODO：做法與結果，帶數字",
      "TODO：做法與結果，帶數字",
    ],
    // 風險職缺的招募主管最想看這段：你怎麼做取捨。
    tradeoff:
      "TODO：門檻怎麼訂的？誤報的成本怎麼權衡？模型怎麼驗證的？",
    links: [
      { label: "GitHub", href: "https://github.com/TODO" },
      // { label: "Demo", href: "https://TODO" },
    ],
  },
  {
    name: "TODO 專案名稱",
    tags: ["Fraud detection", "NLP", "Ensemble"],
    tier: "",
    problem: "TODO",
    results: ["TODO", "TODO", "TODO"],
    tradeoff: "TODO",
    links: [{ label: "GitHub", href: "https://github.com/TODO" }],
  },
  {
    name: "TODO 專案名稱",
    tags: ["Credit risk", "XGBoost", "SHAP"],
    tier: "",
    problem: "TODO",
    results: ["TODO", "TODO", "TODO"],
    tradeoff: "TODO",
    links: [{ label: "GitHub", href: "https://github.com/TODO" }],
  },
];

// ============================================================
// 技術深度 — on-chain / 其他。這區只是佐證，寫短一點。
// ============================================================
export const secondaryProjects = [
  {
    name: "TODO 專案名稱",
    tags: ["On-chain", "Risk scoring"],
    summary: "TODO：一兩句帶過，說明它展示了什麼能力。",
    links: [{ label: "GitHub", href: "https://github.com/TODO" }],
  },
  {
    name: "TODO 專案名稱",
    tags: ["Network analysis"],
    summary: "TODO",
    links: [{ label: "GitHub", href: "https://github.com/TODO" }],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "SQL", "R"] },
  { group: "Modelling", items: ["XGBoost", "scikit-learn", "SHAP"] },
  { group: "Data", items: ["pandas", "Spark", "Dune Analytics"] },
  { group: "Visualisation", items: ["Power BI", "Tableau", "Plotly"] },
];

export const contact = {
  heading: "Open to risk and data analyst roles in Sydney.",
  body: "Risk analytics, financial crime, fraud detection, and data analyst positions in banking, superannuation, and fintech.",
};
