// ===============================
// DASHBOARD LOGIC
// ===============================

const jobs = JSON.parse(localStorage.getItem("jobs")) || [];

let applied = 0;
let knocked = 0;
let shortlisted = 0;

jobs.forEach((job) => {
  applied += job.stats.applied;
  knocked += job.stats.knocked;
  shortlisted += job.stats.shortlisted;
});

// Update stats
document.getElementById("appliedCount").textContent = applied;
document.getElementById("knockedCount").textContent = knocked;
document.getElementById("shortlistedCount").textContent = shortlisted;

// Render jobs
const jobsList = document.getElementById("jobsList");

if (jobs.length === 0) {
  jobsList.innerHTML = `<p class="subtext">No hiring links created yet.</p>`;
} else {
  jobs.forEach((job) => {
    const jobCard = document.createElement("div");
    jobCard.className = "job-card";

    jobCard.innerHTML = `
      <h4>${job.role}</h4>
      <p>${job.description}</p>

      <div class="link-row">
        <input type="text" value="${job.hiringLink}" readonly />
        <button class="copy-btn">Copy</button>
      </div>
    `;

    jobCard.querySelector(".copy-btn").addEventListener("click", () => {
      navigator.clipboard.writeText(job.hiringLink);
      alert("Hiring link copied!");
    });

    jobsList.appendChild(jobCard);
  });
}
