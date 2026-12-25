
const toolTypes = [
  "post",
  "video",
  "product",
  "hashtags",
  "business",
  "ebook"
];

const $ = (id) => document.getElementById(id);

function generateContent() {
  const topic = $("topic").value.trim();
  const type = $("toolType").value;
  const tone = $("tone").value;
  const output = $("output");
  const result = $("result");

  if (!topic) {
    alert("Please enter your topic first.");
    $("topic").focus();
    return;
  }

  const openings = {
    Professional: "Discover a smarter way to explore",
    Creative: "Imagine something extraordinary:",
    Friendly: "Let's talk about",
    Persuasive: "Don't miss the opportunity to discover"
  };

  const opening = openings[tone] || openings.Professional;
  let content = "";

  switch (type) {
    case "post":
      content =
`${opening} ${topic}!

${topic} can open new opportunities and inspire fresh ideas.

What makes it interesting?
• Discover something new.
• Explore useful possibilities.
• Take your next step today.

Share your thoughts in the comments!

#${topic.replace(/\s+/g, "")} #Creativity #Inspiration`;
      break;

    case "video":
      content =
`VIDEO SCRIPT

Topic: ${topic}
Style: ${tone}

HOOK:
Have you ever wondered about ${topic}?

SCENE 1:
Introduce ${topic} with an interesting opening.

SCENE 2:
Explain three important points:
1. What makes it interesting?
2. Why should people care?
3. What can viewers learn?

SCENE 3:
Give a practical example related to ${topic}.

ENDING:
What do you think?
Follow for more useful content!`;
      break;

    case "product":
      content =
`PRODUCT DESCRIPTION

Introducing ${topic}!

${opening} ${topic}.

KEY FEATURES:
• Highlight its main features.
• Explain its practical benefits.
• Describe what makes it different.

WHY CHOOSE IT?
Give your customers clear reasons to consider ${topic}.

CALL TO ACTION:
Discover more and make your next choice today!`;
      break;

    case "hashtags":
      content =
`HASHTAG IDEAS

#${topic.replace(/\s+/g, "")}
#${topic.replace(/\s+/g, "")}Tips
#Trending
#Explore
#CreativeIdeas
#DigitalContent
#SocialMedia
#ContentCreator
#Inspiration
#DiscoverMore`;
      break;

    case "business":
      content =
`BUSINESS NAME IDEAS

Topic: ${topic}

1. Nova ${topic}
2. Prime ${topic}
3. Vision ${topic}
4. Smart ${topic}
5. Next ${topic}
6. Elite ${topic}
7. Future ${topic}
8. Creative ${topic}
9. Bright ${topic}
10. Infinity ${topic}

Choose a name that is easy to remember.
Check availability before using it.`;
      break;

    case "ebook":
      content =
`EBOOK CONCEPT

Topic: ${topic}

SUGGESTED TITLE:
The Complete Guide to ${topic}

BOOK OUTLINE:

Chapter 1: Introduction to ${topic}
Chapter 2: Essential Principles
Chapter 3: Important Skills
Chapter 4: Practical Strategies
Chapter 5: Common Mistakes
Chapter 6: Real-World Applications
Chapter 7: Your Action Plan

CONCLUSION:
Key lessons and next steps.

TARGET:
Readers interested in learning about ${topic}.`;
      break;

    default:
      alert("Please select a valid tool.");
      return;
  }

  result.textContent = content;
  output.style.display = "block";
  output.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

// Make functions available to the HTML buttons
window.generateContent = generateContent;

window.copyResult = async function () {
  const result = $("result");
  const text = result.textContent;

  if (!text) {
    alert("There is no content to copy.");
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    alert("Copied successfully!");
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();

    const copied = document.execCommand("copy");
    area.remove();

    alert(
      copied
        ? "Copied successfully!"
        : "Please select and copy the text manually."
    );
  }
};

// Make all six tool cards clickable
document.querySelectorAll(".tool").forEach((card, index) => {
  card.style.cursor = "pointer";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");

  function selectTool() {
    const selector = $("toolType");
    if (!selector || !toolTypes[index]) return;

    selector.value = toolTypes[index];

    $("generator").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    $("topic").focus({ preventScroll: true });
  }

  card.addEventListener("click", selectTool);

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectTool();
    }
  });
});
