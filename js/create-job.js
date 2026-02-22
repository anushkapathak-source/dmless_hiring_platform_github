document
  .getElementById("createJobForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // 1️⃣ Generate unique job ID
    const jobId = "JOB_" + Date.now();

    // 2️⃣ Collect MCQs
    const mcqs = [
      {
        question: document.getElementById("q1").value,
        options: [
          document.getElementById("q1a").value,
          document.getElementById("q1b").value,
          document.getElementById("q1c").value,
          document.getElementById("q1d").value,
        ],
        correct: document.getElementById("q1correct").value,
      },
      {
        question: document.getElementById("q2").value,
        options: [
          document.getElementById("q2a").value,
          document.getElementById("q2b").value,
          document.getElementById("q2c").value,
          document.getElementById("q2d").value,
        ],
        correct: document.getElementById("q2correct").value,
      },
      {
        question: document.getElementById("q3").value,
        options: [
          document.getElementById("q3a").value,
          document.getElementById("q3b").value,
          document.getElementById("q3c").value,
          document.getElementById("q3d").value,
        ],
        correct: document.getElementById("q3correct").value,
      },
      {
        question: document.getElementById("q4").value,
        options: [
          document.getElementById("q4a").value,
          document.getElementById("q4b").value,
          document.getElementById("q4c").value,
          document.getElementById("q4d").value,
        ],
        correct: document.getElementById("q4correct").value,
      },
      {
        question: document.getElementById("q5").value,
        options: [
          document.getElementById("q5a").value,
          document.getElementById("q5b").value,
          document.getElementById("q5c").value,
          document.getElementById("q5d").value,
        ],
        correct: document.getElementById("q5correct").value,
      },
    ];

    // 3️⃣ Create hiring link
    const hiringLink =
      window.location.origin + "/candidate.html?jobId=" + jobId;

    // 4️⃣ Job object
    const jobData = {
      id: jobId,
      role: document.getElementById("role").value,
      description: document.getElementById("description").value,
      mcqs: mcqs,
      hiringLink: hiringLink,
      stats: {
        applied: 0,
        knocked: 0,
        shortlisted: 0,
      },
    };

    // 5️⃣ Save to localStorage
    const jobs = JSON.parse(localStorage.getItem("jobs")) || [];
    jobs.push(jobData);
    localStorage.setItem("jobs", JSON.stringify(jobs));

    // 6️⃣ Redirect to dashboard
    window.location.href = "dashboard.html";
  });
