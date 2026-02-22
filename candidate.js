// apply theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// get jobId
const params = new URLSearchParams(window.location.search);
const jobId = params.get("jobId");

// fetch jobs
const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
const job = jobs.find((j) => j.id === jobId);

if (!job) {
  document.body.innerHTML =
    "<h2 style='text-align:center'>Invalid Hiring Link</h2>";
  throw new Error("Invalid job");
}

// show job info
document.getElementById("jobInfo").innerHTML = `
  <h2>${job.role}</h2>
  <p>${job.description}</p>
`;

// render questions
const questionsDiv = document.getElementById("questions");

job.questions.forEach((q, index) => {
  const div = document.createElement("div");
  div.className = "question";

  let optionsHTML = "";
  q.options.forEach((opt, i) => {
    optionsHTML += `
      <label>
        <input type="radio" name="q${index}" value="${i}" required />
        ${opt}
      </label>
    `;
  });

  div.innerHTML = `
    <p>Q${index + 1}. ${q.question}</p>
    <div class="options">${optionsHTML}</div>
  `;

  questionsDiv.appendChild(div);
});

// handle submit
document.getElementById("mcqForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let knocked = false;

  job.questions.forEach((q, i) => {
    const selected = document.querySelector(
      `input[name="q${i}"]:checked`,
    ).value;
    if (Number(selected) !== q.correct) {
      knocked = true;
    }
  });

  const stats = JSON.parse(localStorage.getItem("stats")) || {
    applied: 0,
    shortlisted: 0,
    knocked: 0,
  };

  stats.applied++;

  if (knocked) {
    stats.knocked++;
    document.getElementById("result").innerText =
      "❌ You have been knocked out. Thank you for applying.";
  } else {
    stats.shortlisted++;
    document.getElementById("result").innerText =
      "✅ Congratulations! You are shortlisted.";
    document.getElementById("resumeSection").classList.remove("hidden");
  }

  localStorage.setItem("stats", JSON.stringify(stats));
  this.remove();
});
