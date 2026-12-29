const filterGroup = document.querySelector(".filters");
const filterButtons = [...filterGroup.querySelectorAll("button")];
const lessons = [...document.querySelectorAll(".lesson")];
const more = document.querySelector("#more-lessons");
const status = document.querySelector("#lesson-status");
const pageSize = 6;
let topic = "All";
let limit = pageSize;

function renderLessons(announce = false) {
  const matches = lessons.filter(lesson => topic === "All" || lesson.dataset.topic === topic);
  const visible = new Set(matches.slice(0, limit));
  lessons.forEach(lesson => { lesson.hidden = !visible.has(lesson); });
  filterButtons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === topic)));
  more.hidden = matches.length <= limit;
  if (announce) status.textContent = `Showing ${visible.size} of ${matches.length} lessons.`;
}

filterGroup.addEventListener("click", event => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  topic = button.dataset.filter;
  limit = pageSize;
  renderLessons(true);
});

more.addEventListener("click", () => {
  const before = new Set(lessons.filter(lesson => !lesson.hidden));
  limit += pageSize;
  renderLessons(true);
  lessons.find(lesson => !lesson.hidden && !before.has(lesson))?.querySelector("a").focus();
});

filterGroup.hidden = false;
renderLessons();
