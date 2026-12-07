/* ==========================================================================
   PROFILE DATA  -  edit this file to change your name, links, photo, resume,
   about text and contact settings. No other file needs to change.
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.profile = {
  name: "Harischandra Prasad Vissamsetti",
  shortName: "Harischandra",
  initials: "HV",
  headline: "Aspiring Software Engineer, Python Developer, Frontend Developer and Data Analyst",
  education: "Master of Computer Applications (M.C.A.), 2025",

  intro:
    "MCA graduate passionate about software development, data analytics and emerging technologies." +
    " Skilled in Python, SQL, Power BI and Tableau, with strong proficiency in HTML and working knowledge of CSS and JavaScript." +
    " Interested in building practical digital solutions, transforming data into meaningful insights and exploring AI tools such as ChatGPT, Google Gemini and Claude to enhance productivity and problem-solving." +
    " Driven by curiosity, continuous learning and innovation, with a focus on applying technology to solve real-world challenges.",

  /* PROFILE PHOTO
     1. Put your photo in assets/images/profile/ (portrait, about 800 x 1000 px, JPG/WebP, under 200 KB).
     2. Set the path below, e.g. "assets/images/profile/harischandra.jpg".
     This one photo is used for the large portrait AND the small round logo in the
     top-left corner. Leave empty ("") to show the "HV" initials instead. */
  photo: "./assets/images/profile/My_image.jpeg",
  /* Optional: a different, tightly cropped face photo (e.g. 200 x 200 px) for the small
     round logo. Leave "" to reuse the main photo above. */
  avatar: "",
  photoAlt: "Portrait of Harischandra Prasad Vissamsetti",

  /* LINKS
     Paste your full URLs. Anything left empty shows a short notice instead of
     opening a wrong page. Email: just the address, e.g. "name@gmail.com". */
  links: {
    linkedin: "https://www.linkedin.com/in/harischandra-prasad-vissamsetti",
    github: "https://github.com/Harischandra-Prasad-Vissamsetti",
    email: "h7095892743@gmail.com"
  },

  /* RESUME
     Replace the PDF at this path with your own file (same name), or change the
     path here. Nothing else needs to change. */
  resume: {
    file: "./assets/Harischandra_Prasad_Vissamsetti__Resume.pdf",
    downloadName: "Harischandra_Prasad_Vissamsetti_Resume.pdf",
    updated: "" // optional, e.g. "November 2026"
  },

  /* Short facts shown under the hero. Keep them true and verifiable. */
  heroHighlights: [
    { icon: "graduation", value: "MCA, 2025", label: "Master of Computer Applications" },
    { icon: "trophy", value: "98.4%", label: "Test accuracy, Crop Suitability Classification (Logistic Regression)" },
    { icon: "briefcase", value: "AICTE + VOIS", label: "Virtual Internship in Data Analytics, 2026" }
  ],

  /* ABOUT: each quoted text below is ONE paragraph. Keep a comma after every
     paragraph except the last one. */
  about: {
    paragraphs: [
      "I am an MCA graduate (2025) with a foundation in programming, databases and web technologies. I have gained practical experience through internships in Data Analytics with AICTE–VOIS in association with Edunet Foundation, MERN Full Stack Development through Ethnus, and technical project work with FixityEDX. I have also completed a project-based virtual internship through EdVyro.",

      "My core areas of interest are Data Analytics, Python Development and Frontend Development. I work with Python, SQL, HTML, CSS, JavaScript, Power BI, Tableau and Excel, and enjoy applying technology to practical challenges while continuously expanding my skills.",

      "I have further strengthened my technical knowledge through courses and learning programmes from Google, IBM, Cisco Networking Academy, Edunet Foundation, NASSCOM FutureSkills Prime, Great Learning, Infosys, GUVI, Udemy, Forage, LinkedIn and AICTE, including an AICTE cohort programme.",

      "Beyond technology, I have a strong interest in public administration and governance. My long-term ambition is to clear the UPSC Civil Services Examination and become an Indian Administrative Service (IAS) officer, contributing to society through responsible public service and good governance."
    ],
    facts: [
      { icon: "graduation", label: "Education", value: "MCA, 2025" },
      { icon: "bar-chart", label: "Focus", value: "Data analytics and Python" },
      { icon: "briefcase", label: "Internship", value: "AICTE + VOIS, Data Analytics" },
      { icon: "wrench", label: "Tools", value: "Python, SQL, Power BI, Tableau, Excel" }
    ]
  },

  /* CONTACT FORM
     The form only sends messages once you connect a free form service.
     See README.md, section "Connect the contact form". Paste the endpoint here. */
  contact: {
    intro: "Questions, opportunities or feedback on a project are all welcome. Send a message and I will reply by email.",
    form: {
      endpoint: "https://api.web3forms.com/submit",
      extraFields: { access_key: "eabf2310-0841-48cf-a4b5-d8a2fce75994" }
    }
  },

  site: {
    showPlaceholderBadges: false, // set to true to show "Placeholder" tags on unfinished entries
    initialProjectsVisible: 6    // how many project cards show before "View More Projects"
  }
};

/* ==========================================================================
   EMAIL BUTTONS (footer and Contact section)
   A normal email link only works if the visitor's computer has an email app
   set up. This makes the Email buttons open Gmail's compose window in a new
   browser tab instead, so they work on any computer. If the browser blocks the
   new tab, it falls back to the normal email link. You do not need to edit this.
   ========================================================================== */
(function () {
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
    if (!a) return;
    var address = decodeURIComponent(a.getAttribute("href").replace(/^mailto:/i, "").split("?")[0]);
    if (!address) return;
    e.preventDefault();
    e.stopPropagation();
    var url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(address);
    var win = window.open(url, "_blank");
    if (win) { win.opener = null; } else { window.location.href = "mailto:" + address; }
  }, true);
})();