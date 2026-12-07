/* ==========================================================================
   SKILLS DATA  -  add a skill by adding { name, icon } to a group's items.
   Add a new group by copying a whole { id, title, icon, items } block.
   Available icons: code, terminal, globe, layout, database, bar-chart, table,
   sparkles, bot, search, wrench, file-text, git-branch, github, notebook, cpu,
   shield, folder, layers.
   No proficiency percentages are shown on purpose.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.skills = [
  {
    id: "programming",
    title: "Programming",
    icon: "code",
    items: [
      { name: "Python", icon: "terminal" },
      { name: "JavaScript", icon: "code" }
    ]
  },
  {
    id: "web",
    title: "Web Technologies",
    icon: "globe",
    items: [
      { name: "HTML", icon: "layout" },
      { name: "CSS", icon: "layers" }
    ]
  },
  {
    id: "database",
    title: "Database",
    icon: "database",
    items: [
      { name: "SQL", icon: "database" },
      { name: "MongoDB", icon: "database" }
    ]
  },
  {
    id: "analytics",
    title: "Data Analytics",
    icon: "bar-chart",
    items: [
      { name: "Power BI", icon: "bar-chart" },
      { name: "Tableau", icon: "bar-chart" },
      { name: "Microsoft Excel", icon: "table" }
    ]
  },
  {
    id: "ai",
    title: "AI Tools",
    icon: "sparkles",
    items: [
      { name: "ChatGPT", icon: "bot" },
      { name: "Gemini", icon: "sparkles" },
      { name: "Perplexity", icon: "search" },
      { name: "Claude", icon: "cpu" }
    ]
  },
  {
    id: "other",
    title: "Other",
    icon: "wrench",
    items: [
      { name: "MS Office", icon: "file-text" },
      { name: "Git", icon: "git-branch" },
      { name: "GitHub", icon: "github" },
      { name: "Google Colab", icon: "notebook" },
      { name: "Visual Studio Code", icon: "code" }
    ]
  }
];
