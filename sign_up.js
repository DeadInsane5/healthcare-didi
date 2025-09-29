document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const dob = document.getElementById("dob").value;
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!name || !dob || !email || !password) {
    alert("Please fill in all fields.");
    return;
  }

  // Example check for password length
  if (password.length < 6) {
    alert("Password must be at least 6 characters long.");
    return;
  }

  alert(`Welcome, ${name}! Your account has been created.`);
  document.getElementById("signupForm").reset();
});