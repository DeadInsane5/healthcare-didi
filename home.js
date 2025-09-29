// Handle button clicks
document.querySelectorAll(".btn").forEach(button => {
  button.addEventListener("click", () => {
    const topic = button.parentElement.querySelector("h3").textContent;
    alert(`You selected: ${topic}. Let's start your journey!`);
    // Example: redirect to questionnaire
    // window.location.href = `${topic.toLowerCase()}.html`;
  });
});

// Profile click
document.querySelector(".profile img").addEventListener("click", () => {
  alert("Profile clicked! Redirecting...");
  // window.location.href = "profile.html";
});