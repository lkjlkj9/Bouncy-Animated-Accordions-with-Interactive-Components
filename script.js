const questions = [
  {
    question: "What is the difference between a UI and UX Designer?",
    content:
      "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
  },
  {
    question: "How to become a UI designer?",
    content:
      "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
  },
  {
    question: "What is the best UI design tool?",
    content:
      "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
  },
  {
    question: "What is the best place to learn Figma?",
    content:
      "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
  },
  {
    question: "Should designers code?",
    content:
      "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
  },
];

const accordionBox = document.querySelector(".accordion-box");

function createAccordion(questions, accordionBox) {
  questions.forEach((item) => {
    const accordion = document.createElement("div");
    accordion.classList.add("accordion");

    const accBtn = document.createElement("button");
    accBtn.classList.add("accBtn");

    const question = document.createElement("span");
    question.textContent = item.question;
    question.classList.add("question");


    const arrow = document.createElement("i");
    arrow.classList.add("fa-solid", "fa-angle-down", "arrow");

    accBtn.append(question, arrow);

    const dropContent = document.createElement("div");
    dropContent.classList.add("drop-content");

    const content = document.createElement("span");
    content.textContent = item.content;
    content.classList.add("content");

    const dropbtn = document.createElement("button");
    dropbtn.classList.add("dropbtn");
    dropbtn.textContent = 'Learn more';

    dropContent.append(content, dropbtn);

    accordion.append(accBtn);
    accordion.append(dropContent);

    accordionBox.append(accordion);
  });
}

createAccordion(questions, accordionBox);

accordionBox.addEventListener("click", (e) => {
  const button = e.target.closest(".accBtn");

  if (!button) return;
  const accordion = button.closest(".accordion");
  const dropContent = accordion.querySelector(".drop-content");
  const arrow = button.querySelector(".arrow");

  button.classList.toggle("active");
  dropContent.classList.toggle("active");
  arrow.classList.toggle("active");
});

