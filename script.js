
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contentForm");
  const topicInput = document.getElementById("topic");
  const toolType = document.getElementById("toolType");
  const toneInput = document.getElementById("tone");
  const output = document.getElementById("output");
  const result = document.getElementById("result");
  const copyBtn = document.getElementById("copyBtn");
  const clearBtn = document.getElementById("clearBtn");
  const status = document.getElementById("status");
  const generateBtn = document.getElementById("generateBtn");

  if (!form || !topicInput || !toolType || !result) {
    console.error("CREOVIA AI: Required HTML elements are missing.");
    return;
  }

  function generateContent(topic, type, tone) {

    switch (type) {

      case "post":
        return `✨ Discover something amazing!

${topic}

Turn your ideas into action and make every moment count.

What do you think? Share your thoughts below!

#Creativity #Inspiration #${topic.replace(/\s+/g, "")}`;

      case "video":
        return `VIDEO SCRIPT

Topic: ${topic}
Style: ${tone}

HOOK:
Have you ever wondered about ${topic}?

SCENE 1:
Introduce the topic with an interesting opening.

SCENE 2:
Explain three important points about ${topic}.

SCENE 3:
Give the audience a useful tip or example.

ENDING:
What do you think? Share your thoughts and follow for more!`;

      case "product":
        return `PRODUCT DESCRIPTION

Discover ${topic}!

Designed to bring value and convenience to your everyday life.

WHY CHOOSE IT?

• Practical and useful.
• Designed with quality in mind.
• A great choice for your needs.

Explore more and discover the difference!`;

      case "hashtags":
        return `HASHTAGS FOR ${topic}

#${topic.replace(/\s+/g, "")}
#Trending
#CreativeIdeas
#Inspiration
#ContentCreator
#DigitalMarketing
#ExploreMore
#SocialMedia
#NewIdeas`;

      case "business":
        return `BUSINESS NAME IDEAS

1. Nova ${topic}
2. Smart ${topic}
3. Prime ${topic}
4. Bright ${topic}
5. Future ${topic}
6. Vision ${topic}
7. Elite ${topic}
8. Creative ${topic}

Remember to check name availability before choosing.`;

      case "ebook":
        return `EBOOK CONCEPT

Topic: ${topic}

SUGGESTED TITLE:
The Complete Guide to ${topic}

CHAPTERS:

1. Introduction to ${topic}
2. Essential Principles
3. Practical Strategies
4. Common Mistakes
5. Advanced Ideas
6. Real-World Applications
7. Action Plan
8. Conclusion`;

      default:
        return "Please choose a valid content tool.";
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const topic = topicInput.value.trim();
    const type = toolType.value;
    const tone = toneInput.value;

    if (!topic) {
      status.textContent = "Please enter a topic first.";
      topicInput.focus();
      return;
    }

    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    try {
      const generatedText = generateContent(topic, type, tone);

      result.textContent = generatedText;
      output.style.display = "block";
      status.textContent = "Your content is ready!";

      output.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });

    } catch (error) {
      console.error(error);
      status.textContent = "Something went wrong. Please try again.";
    } finally {
      generateBtn.disabled = false;
      generateBtn.textContent = "Generate Content ✨";
    }
  });

  copyBtn.addEventListener("click", async function () {

    const text = result.textContent.trim();

    if (!text) {
      status.textContent = "There is no content to copy.";
      return;
    }

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temporary = document.createElement("textarea");
        temporary.value = text;
        temporary.style.position = "fixed";
        temporary.style.opacity = "0";
        document.body.appendChild(temporary);
        temporary.select();

        const copied = document.execCommand("copy");
        temporary.remove();

        if (!copied) {
          throw new Error("Copy failed");
        }
      }

      status.textContent = "Copied successfully!";

    } catch (error) {
      console.error(error);
      status.textContent = "Copy failed. Please select the text manually.";
    }
  });

  clearBtn.addEventListener("click", function () {
    result.textContent = "";
    topicInput.value = "";
    output.style.display = "none";
    status.textContent = "";
    topicInput.focus();
  });

  console.log("CREOVIA AI loaded successfully.");

});
