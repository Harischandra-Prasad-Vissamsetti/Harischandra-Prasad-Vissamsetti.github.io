/* ==========================================================================
   PROJECTS DATA  -  add as many projects as you like. Copy one block, paste it
   at the END of the list (add a comma between blocks) and edit the values.
   Filters ("All", "Data Analytics", ...) and "View More Projects" update
   automatically.

   Fields
     id            unique, lowercase, no spaces (e.g. "sales-dashboard")
     title         project name
     categories    one or more, e.g. ["Machine Learning"]. Each new category
                   becomes a filter button automatically.
     summary       1-2 sentences shown on the card
     description   optional longer text shown in the "View Project" window
     technologies  list of tools shown as tags
     features      list of key points shown on the card
     metrics       optional results, e.g. [{ label: "Test accuracy", value: "98.4%" }]
     image         screenshot path, e.g. "assets/images/projects/crop.png".
                   Use "" until you have a real screenshot.
     imageAlt      short description of the screenshot for screen readers
     demoUrl       live demo link or ""
     repoUrl       GitHub repository link or "" (paste the real URL when ready)
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.projects = [
  {
    id: "seasonal-agriculture-analysis",
    title: "Seasonal Agriculture Performance Analysis",
    categories: ["Data Analytics"],
    summary:
      "A data analytics project that examines agriculture performance across seasons, using Python for analysis and visualizations built in Google Colab.",
    description:
      "Built as a notebook in Google Colab. The analysis is done in Python and the findings are presented through data visualizations.",
    technologies: ["Python", "Data Analysis", "Data Visualization", "Google Colab"],
    features: [
      "Data analysis in Python",
      "Visualizations that show seasonal patterns",
      "Notebook workflow in Google Colab"
    ],
    metrics: [],
    image: "./assets/images/projects/Seasonal_agriculture_dashboard.png",
    imageAlt: "",
    demoUrl: "",
    repoUrl: "https://github.com/Harischandra-Prasad-Vissamsetti/Seasonal-Agriculture-Performance-Analysis.git"
  },
  {
    id: "crop-suitability-classification",
    title: "Crop Suitability Classification System",
    categories: ["Machine Learning"],
    summary:
      "A machine learning classifier trained on the Crop Recommendation Dataset. Three models were compared and Logistic Regression performed best.",
    description:
      "Logistic Regression, KNN and Decision Tree models were trained and evaluated on the Crop Recommendation Dataset. Logistic Regression gave the best result with 98.4% test accuracy.",
    technologies: ["Python", "Machine Learning", "Logistic Regression", "KNN", "Decision Tree"],
    features: [
      "Compares three classification models",
      "Best model: Logistic Regression",
      "98.4% test accuracy"
    ],
    metrics: [
      { label: "Best model", value: "Logistic Regression" },
      { label: "Test accuracy", value: "98.4%" }
    ],
    image: "./assets/images/projects/Crop_Suitability_Dashboard.png",
    imageAlt: "",
    demoUrl: "",
    repoUrl: "https://github.com/Harischandra-Prasad-Vissamsetti/Crop-Suitability-Classification.git"
  },
  {
    id: "fraud-shield",
    title: "Fraud Shield: Detecting Credit Card Fraud with Machine Learning",
    categories: ["Machine Learning"],
    summary:
      "A machine learning project that detects fraudulent credit card transactions using Logistic Regression and other classification models.",
    description:
      "Fraud Shield applies classification models, including Logistic Regression, to the problem of credit card fraud detection.",
    technologies: ["Python", "Machine Learning", "Logistic Regression", "Classification"],
    features: [
      "Credit card fraud detection",
      "Built with Logistic Regression and other classification models"
    ],
    metrics: [],
    image: "./assets/images/projects/Credit_Card_Fraud_with_Machine Learning.png",
    imageAlt: "",
    demoUrl: "",
    repoUrl: "https://github.com/Harischandra-Prasad-Vissamsetti/Fraud-Shield-Credit-Card-Fraud-Detection.git"
  }

  /* ---- Copy this template for your next project (remove the comment marks) ----
  ,{
    id: "my-next-project",
    title: "Project title",
    categories: ["Data Analytics"],
    summary: "One or two sentences.",
    description: "",
    technologies: ["Python"],
    features: ["First key point"],
    metrics: [],
    image: "",
    imageAlt: "",
    demoUrl: "",
    repoUrl: ""
  }
  ---------------------------------------------------------------------------- */
];
