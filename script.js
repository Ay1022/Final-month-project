const projects = [
  {
    img: "Taxpayer.png",
    title: "Taxpayer Portal",
    description: "A responsive taxpayer portal interface designed to provide users with an organized way to access tax-related services and enter their information through structured forms.",
    tags: ["HTML", "CSS", "JavaScript"],
    highlight: "Form design, responsive layouts, and CSS styling",
    codeUrl: "https://github.com/Ay1022/html-css-practice/blob/main/practice-3.1.html",
    demoUrl: "https://ay1022.github.io/practice-3.1",
  },
  {
    img: "skycast.png",
    title: "SkyCast Weather App",
    description: "A responsive weather application interface developed from a Figma design, providing a clean layout for different screen sizes.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    highlight: "Responsive design using CSS Grid, Flexbox, and media queries",
    codeUrl: "https://github.com/Ay1022/skycast-weather-",
    demoUrl: "https://ay1022.github.io/skycast-weather-/",
  },
  {
    img: "LawLens.png",
    title: "LawLens - AI Contract Analysis",
    description: "An AI-powered mobile application that analyzes commercial contracts, generates summaries, identifies potential risks, and helps users understand complex legal clauses.",
    tags: ["Flutter", "Python", "MongoDB", "Gemini API", "AI"],
    highlight: "AI-powered contract summarization, clause analysis, and risk detection",
    codeUrl: "https://github.com/Ay1022/Final-month-project/blob/main/LawLwns%20poster.pdf",
    demoUrl: "",
  },
  {
  img: "respo.png",
  title: "Responsive Web Design",
  description: "A responsive website built to provide a smooth browsing experience across mobile phones, tablets, and desktop screens.",
  tags: ["HTML", "CSS", "Responsive Design"],
  highlight: "Mobile-first design, media queries, Flexbox, and CSS Grid",
  codeUrl: "https://github.com/Ay1022/Practice-10.1.git",
  demoUrl: "",
},
];

const template = document.getElementById("project-card");
const grid = document.getElementById("projects");

projects.forEach((project)=>{
  const card = template.content.cloneNode(true);
  card.querySelector("h3").textContent = project.title;
  card.querySelector(".description").textContent = project.description;
  project.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    span.classList.add("tag");
    card.querySelector(".tags").append(span);
  });
  card.querySelector(".highlight").textContent=project.highlight;
  
  card.querySelector(".code").href = project.codeUrl;
  card.querySelector(".demo").href = project.demoUrl;
  const image = card.querySelector(".project-img");

    image.src = project.img;
    image.alt = project.title;

  grid.append(card)
})