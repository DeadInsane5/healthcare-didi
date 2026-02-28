document.getElementById("signinForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Please enter both Email and Password.");
    return;
  }

  // Demo authentication logic (replace with real backend later)
  if (email === "test@example.com" && password === "123456") {
    alert("Login successful! Welcome back.");
    // Redirect example:
    window.location.href = "/public/pages/home/home.html";
  } else {
    alert("Invalid email or password. Try again.");
  }

  document.getElementById("signinForm").reset();
});