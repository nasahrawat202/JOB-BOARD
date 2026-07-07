document.addEventListener("DOMContentLoaded", () => {
  const jobForm = document.getElementById("jobForm");
  const postedJobsContainer = document.getElementById("postedJobsContainer");

  let jobs = JSON.parse(localStorage.getItem("employerJobs")) || [];

  // Display jobs on page load
  function displayPostedJobs() {
    postedJobsContainer.innerHTML = "";

    if (jobs.length === 0) {
      postedJobsContainer.innerHTML = "<p>No jobs posted yet.</p>";
      return;
    }

    jobs.forEach((job, index) => {
      const div = document.createElement("div");
      div.classList.add("job-item");
      div.innerHTML = `
        <h4>${job.title}</h4>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Type:</strong> ${job.type}</p>
        <p><strong>Salary:</strong> ${job.salary}</p>
        <p>${job.description}</p>
        <p><strong>Skills:</strong> ${job.skills}</p>
        <button onclick="deleteJob(${index})">Delete</button>
        <button class="edit" onclick="editJob(${index})">Edit</button>
      `;
      postedJobsContainer.appendChild(div);
    });
  }

  // Submit job form
  jobForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const job = {
      title: document.getElementById("title").value,
      company: document.getElementById("company").value,
      location: document.getElementById("location").value,
      salary: document.getElementById("salary").value,
      type: document.getElementById("type").value,
      description: document.getElementById("description").value,
      skills: document.getElementById("skills").value,
    };

    jobs.push(job);
    localStorage.setItem("employerJobs", JSON.stringify(jobs));
    displayPostedJobs();
    jobForm.reset();
  });

  // Delete job
  window.deleteJob = (index) => {
    if (confirm("Are you sure you want to delete this job?")) {
      jobs.splice(index, 1);
      localStorage.setItem("employerJobs", JSON.stringify(jobs));
      displayPostedJobs();
    }
  };

  // Edit job
  window.editJob = (index) => {
    const job = jobs[index];
    document.getElementById("title").value = job.title;
    document.getElementById("company").value = job.company;
    document.getElementById("location").value = job.location;
    document.getElementById("salary").value = job.salary;
    document.getElementById("type").value = job.type;
    document.getElementById("description").value = job.description;
    document.getElementById("skills").value = job.skills;

    // Remove old job and re-submit to update
    jobs.splice(index, 1);
    localStorage.setItem("employerJobs", JSON.stringify(jobs));
    displayPostedJobs();
  };

  // Initial load
  displayPostedJobs();
});

// Logout (just clears session)
function logout() {
  alert("Logged out successfully.");
  window.location.href = "login.html";
}
