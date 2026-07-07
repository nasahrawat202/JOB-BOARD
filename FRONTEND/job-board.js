// Simulated Job Listings
const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechStars",
    location: "Delhi, India",
    description: "Create responsive UI using HTML, CSS, and JavaScript."
  },
  {
    id: 2,
    title: "Backend Developer",
    company: "CodeCraft",
    location: "Mumbai, India",
    description: "Build APIs using Node.js and Express.js, manage databases."
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "PixelPerfect",
    location: "Bangalore, India",
    description: "Design engaging user interfaces using Figma and Adobe XD."
  }
];

// Load jobs on page
function loadJobs() {
  const jobList = document.getElementById("jobList");
  if (!jobList) return;

  jobList.innerHTML = "";
  jobs.forEach(job => {
    const jobItem = document.createElement("div");
    jobItem.classList.add("job-item");
    jobItem.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p><strong>Location:</strong> ${job.location}</p>
      <p>${job.description}</p>
      <button onclick="applyJob(${job.id})">Apply Now</button>
      <button onclick="saveJob(${job.id})">Save Job</button>
    `;
    jobList.appendChild(jobItem);
  });
}

// Apply for a job
function applyJob(jobId) {
  const user = JSON.parse(localStorage.getItem("loggedInCandidate"));
  if (!user) {
    alert("Please log in to apply for jobs.");
    return;
  }

  const appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
  if (appliedJobs.includes(jobId)) {
    alert("You have already applied for this job.");
    return;
  }

  appliedJobs.push(jobId);
  localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));
  alert("Application submitted! (Simulated email sent)");
}

// Save a job
function saveJob(jobId) {
  const user = JSON.parse(localStorage.getItem("loggedInCandidate"));
  if (!user) {
    alert("Please log in to save jobs.");
    return;
  }

  const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
  if (savedJobs.includes(jobId)) {
    alert("This job is already saved.");
    return;
  }

  savedJobs.push(jobId);
  localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
  alert("Job saved successfully.");
}

// Display welcome message in nav bar
function showWelcomeMessage() {
  const currentCandidate = JSON.parse(localStorage.getItem("loggedInCandidate"));
  const welcomeEl = document.getElementById("welcomeUser");

  if (currentCandidate && welcomeEl) {
    welcomeEl.textContent = `Welcome, ${currentCandidate.name}`;
    welcomeEl.classList.add("show");
  }
}

// Search functionality
function setupSearch() {
  const searchInput = document.getElementById("searchInput");
  if (!searchInput) return;

  searchInput.addEventListener("input", function () {
    const keyword = searchInput.value.toLowerCase();
    const filteredJobs = jobs.filter(job =>
      job.title.toLowerCase().includes(keyword) ||
      job.company.toLowerCase().includes(keyword) ||
      job.location.toLowerCase().includes(keyword) ||
      job.description.toLowerCase().includes(keyword)
    );

    displayFilteredJobs(filteredJobs);
  });
}

function displayFilteredJobs(filteredJobs) {
  const jobList = document.getElementById("jobList");
  if (!jobList) return;

  jobList.innerHTML = "";
  if (filteredJobs.length === 0) {
    jobList.innerHTML = "<p>No jobs found.</p>";
    return;
  }

  filteredJobs.forEach(job => {
    const jobItem = document.createElement("div");
    jobItem.classList.add("job-item");
    jobItem.innerHTML = `
      <h3>${job.title}</h3>
      <p><strong>Company:</strong> ${job.company}</p>
      <p><strong>Location:</strong> ${job.location}</p>
      <p>${job.description}</p>
      <button onclick="applyJob(${job.id})">Apply Now</button>
      <button onclick="saveJob(${job.id})">Save Job</button>
    `;
    jobList.appendChild(jobItem);
  });
}

// Scroll nav links smoothly
function setupSmoothScroll() {
  const links = document.querySelectorAll(".main-nav a[href^='#']");
  links.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// Initialize everything
document.addEventListener("DOMContentLoaded", function () {
  loadJobs();
  setupSearch();
  setupSmoothScroll();
  showWelcomeMessage();
});
