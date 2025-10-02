document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form[data-form-type]");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formType = form.dataset.formType;
    const formData = new FormData(form);
    const answers = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType, answers }),
      });

      const result = await res.json();
      console.log("✅ Saved:", result);

      // Redirect to solution page
      window.location.href = `/pages/solutions/solution_${formType}.html`;
    } catch (err) {
      console.error("❌ Error:", err);
      alert("Something went wrong. Try again.");
    }
  });
});

