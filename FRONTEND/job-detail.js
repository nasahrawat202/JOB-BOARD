// js/job-detail.js

// Sample jobs (same as in jobs.js)
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechStars",
    location: "Delhi, India",
    description: "Create responsive UI with HTML/CSS/JS. Collaborate with backend team."
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "CodeCraft",
    location: "Mumbai, India",
    description: "Develop APIs and manage server-side logic using Node.js."
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "DesignX",
    location: "Remote",
    description: "Create engaging, user-friendly designs and wireframes."
  }
];

function getJobIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id"));
}

function loadJobDetails() {
  const jobId = getJobIdFromURL();
  const job = jobs.find(j => j.id === jobId);

  if (job) {
    document.getElementById("jobTitle").textContent = job.title;
    document.getElementById("jobCompany").textContent = `Company: ${job.company}`;
    document.getElementById("jobLocation").textContent = `Location: ${job.location}`;
    document.getElementById("jobDescription").textContent = job.description;
  } else {
    document.querySelector("main").innerHTML = "<p>Job not found.</p>";
  }
}

function applyJob() {
  alert("Application submitted!");
}

window.onload = loadJobDetails;
