document.getElementById("dietForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const meals = document.querySelector('input[name="meals"]:checked');
  const fruits = document.querySelector('input[name="fruits"]:checked');
  const water = document.querySelector('input[name="water"]:checked');

  if (!meals || !fruits || !water) {
    alert("Please answer all questions before submitting.");
    return;
  }

  // Example: send to backend later
  // fetch('/save-answers', { method: 'POST', body: JSON.stringify({meals, fruits, water}) });
});