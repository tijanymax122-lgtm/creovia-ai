
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contentForm");
  const button = document.getElementById("generateBtn");
  const output = document.getElementById("result");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const topic = document.getElementById("topic")?.value.trim();
      const platform = document.getElementById("platform")?.value;

      if (!topic) {
        output.textContent = "Please enter a topic first.";
        return;
      }

      output.textContent =
        "Your content idea:\n\n" +
        "Topic: " + topic + "\n" +
        "Platform: " + (platform || "Social Media") +
        "\n\nCreate an engaging introduction, " +
        "three useful points, and a call to action.";
    });
  }
});
