const navItems = document.querySelectorAll(".nav-item");
const viewPanels = document.querySelectorAll("[data-view-panel]");
const pageTitle = document.getElementById("page-title");
const taskCards = document.querySelectorAll("[data-target-view]");
const playFlowButton = document.getElementById("play-flow");

const pageTitles = {
  workspace: "研究工作台",
  todo: "待办",
  library: "文献库",
  topics: "研究主题库",
  assistant: "研究助理",
  writing: "写作台",
};

function activateView(viewName) {
  navItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.view === viewName);
  });

  viewPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.viewPanel === viewName);
  });

  pageTitle.textContent = pageTitles[viewName] || "ima 科研首页";
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    activateView(item.dataset.view);
  });
});

taskCards.forEach((card) => {
  card.addEventListener("click", () => {
    activateView(card.dataset.targetView);
  });
});

if (playFlowButton) {
  playFlowButton.addEventListener("click", async () => {
    const sequence = ["library", "topics", "assistant", "writing"];

    for (const viewName of sequence) {
      activateView(viewName);
      await new Promise((resolve) => window.setTimeout(resolve, 900));
    }
  });
}
