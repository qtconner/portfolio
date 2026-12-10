const currentPage = window.location.pathname.split("/").pop();
if (currentPage === "soft-skills.html") {
  window.location.replace("writing.html");
}

const button = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");
if (button && nav) {
  button.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });

  const writingLink = nav.querySelector('a[href="writing.html"]');
  const softSkillsLink = nav.querySelector('a[href="soft-skills.html"]');
  if (writingLink && softSkillsLink) {
    writingLink.textContent = "Writing & soft skills";
    softSkillsLink.remove();
  }
}

const competencyCards = [...document.querySelectorAll(".section .grid article")];
const writingCard = competencyCards.find(
  (card) => card.querySelector("h2")?.textContent.trim() === "Writing",
);
const softSkillsCard = competencyCards.find(
  (card) => card.querySelector("h2")?.textContent.trim() === "Soft skills",
);
if (writingCard && softSkillsCard) {
  writingCard.querySelector("h2").textContent = "Writing & soft skills";
  writingCard.querySelector("a").textContent = "View portfolio ↗";
  softSkillsCard.remove();
}