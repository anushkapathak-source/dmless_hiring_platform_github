// SIGNUP
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const recruiters = JSON.parse(localStorage.getItem("recruiters")) || [];

    const exists = recruiters.find((r) => r.email === email);
    if (exists) {
      alert("Email already registered");
      return;
    }

    const recruiter = {
      id: "rec_" + Date.now(),
      name,
      email,
      password,
    };

    recruiters.push(recruiter);
    localStorage.setItem("recruiters", JSON.stringify(recruiters));

    alert("Signup successful");
    window.location.href = "/login.html";
  });
}

// LOGIN
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const recruiters = JSON.parse(localStorage.getItem("recruiters")) || [];

    const recruiter = recruiters.find(
      (r) => r.email === email && r.password === password,
    );

    if (!recruiter) {
      alert("Invalid credentials");
      return;
    }

    localStorage.setItem("loggedInRecruiter", recruiter.id);
    window.location.href = "/dashboard.html";
  });
}
