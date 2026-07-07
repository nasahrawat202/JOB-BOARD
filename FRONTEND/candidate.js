document.addEventListener('DOMContentLoaded', () => {
  // ✅ Load candidate profile info
  const currentUser = JSON.parse(localStorage.getItem('currentUser'));

  if (!currentUser || !currentUser.name || !currentUser.email) {
    console.warn('No logged-in user found or data is incomplete.');
    document.getElementById('candidateName').textContent = 'Unknown';
    document.getElementById('candidateEmail').textContent = 'Unknown';
  } else {
    document.getElementById('candidateName').textContent = currentUser.name;
    document.getElementById('candidateEmail').textContent = currentUser.email;
  }

  // ✅ Load saved jobs
  const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
  const savedContainer = document.getElementById('savedJobsContainer');
  savedContainer.innerHTML = ''; // clear existing content

  if (savedJobs.length === 0) {
    savedContainer.innerHTML = '<p>No saved jobs.</p>';
  } else {
    savedJobs.forEach(job => {
      const div = document.createElement('div');
      div.className = 'job-card';
      div.innerHTML = `
        <h4>${job.title}</h4>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Location:</strong> ${job.location}</p>
      `;
      savedContainer.appendChild(div);
    });
  }

  // ✅ Load applied jobs
  const appliedJobs = JSON.parse(localStorage.getItem('appliedJobs')) || [];
  const appliedContainer = document.getElementById('appliedJobsContainer');
  appliedContainer.innerHTML = ''; // clear existing content

  if (appliedJobs.length === 0) {
    appliedContainer.innerHTML = '<p>No applied jobs.</p>';
  } else {
    appliedJobs.forEach(job => {
      const div = document.createElement('div');
      div.className = 'job-card';
      div.innerHTML = `
        <h4>${job.title}</h4>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Status:</strong> ${job.status || 'Applied'}</p>
      `;
      appliedContainer.appendChild(div);
    });
  }
});

// ✅ Logout function
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// ✅ Back button
function goBack() {
  window.location.href = 'job-board.html';
}
