const loginBox = document.getElementById("loginBox");
const signupBox = document.getElementById("signupBox");

document.getElementById("showSignup").addEventListener("click", () => {
  loginBox.classList.remove("active");
  signupBox.classList.add("active");
});

document.getElementById("showLogin").addEventListener("click", () => {
  signupBox.classList.remove("active");
  loginBox.classList.add("active");
});

// Default: show login
loginBox.classList.add("active");

// LOGIN FORM REDIRECT
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // stop default form behavior
  window.location.href = "index.html"; // redirect to main page
});
