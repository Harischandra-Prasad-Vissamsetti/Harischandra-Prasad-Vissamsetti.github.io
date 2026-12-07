/* ==========================================================================
   CERTIFICATES DATA  -  the entries below are PLACEHOLDERS.
   To add a real certificate: copy a block, set placeholder to false (or delete
   the line), and fill in the fields. Leave a field as "" if it does not apply;
   empty fields are simply not shown. Do not guess dates or credential IDs.

     category        groups the filter buttons (e.g. "NPTEL", "Internship", "Python")
     title           certificate name
     issuer          organization that issued it
     date            free text you choose, e.g. "March 2026"
     credentialId    ID printed on the certificate, or ""
     image           path such as "assets/images/certificates/nptel-1.jpg", or ""
     verifyUrl       official verification link, or ""
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};

window.PORTFOLIO.certificates = [
  {
    id: "nptel-elite-silver",
    category: "NPTEL",
    title: "Introduction to Industry 4.0 and Industrial Inteernet of Things",
    issuer: "NPTEL",
    date: "May 2024",
    credentialId: "NPTEL24CS34S669900914",
    image: "./assets/images/certificates/IIOT 4.0.jpeg",
    verifyUrl: "https://nptel.ac.in/noc/E_Certificate/NPTEL24CS34S66990091430496131",
    placeholder: false
  },
   {
    id: "nptel-elite-silver",
    category: "NPTEL",
    title: "Privacy and Security in Online Social Media",
    issuer: "NPTEL",
    date: "May 2025",
    credentialId: "NPTEL25CS79S560001257",
    image: "./assets/images/certificates/Privacy_and_security.jpeg",
    verifyUrl: "https://nptel.ac.in/noc/E_Certificate/NPTEL25CS79S56000125704481295",
    placeholder: false
  },
  {
    id: "aicte-vois-internship-certificate",
    category: "Internship",
    title: "VOIS Virtual Internship in Data Analytics: Completion Certificate",
    issuer: "TIRTC, Edunet Foundation and Vodafone Idea Foundation",
    date: "November 2026",
    credentialId: "",
    image: "./assets/images/certificates/TIRTC.jpeg",
    verifyUrl: " ",
    placeholder: false
  },
  {
    id: "python-certification",
    category: "Certificate of Completion",
    title: "Python Programming Course in Telugu: Beginner to Advanced with Certification",
    issuer: "GUVI Geek Networks (in association with HCL)",
    date: "August 2023",
    credentialId: "9x91d0JwI8Tcp4t620",
    image: "./assets/images/certificates/Python_Certificate.jpeg",
    verifyUrl: "https://www.guvi.in/share-certificate/9x91d0Jw18Tcp4t620",
    placeholder:false
  },
  {
    id: "google-digital-marketing",
    category: "Digital Marketing",
    title: "Fundamentals of Digital Marketing",
    issuer: "Google (Skillshop)",
    date: "September 2023",
    credentialId: "209300138",
    image: "./assets/images/certificates/Fundamental_of_digital_marketing.jpeg",
    verifyUrl: "https://skillshop.exceedlms.com/student/award/HVeXwiypGkmDP4uWE7Mn5kXr",
    placeholder: false
  }
];
