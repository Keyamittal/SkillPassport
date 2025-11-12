const userSkills = JSON.parse(localStorage.getItem("userSkills")) || {
  logic: 60, problem: 60, creativity: 60, teamwork: 60
};
const userDomain = localStorage.getItem("bestDomain") || "general";

const taskLibrary = {
  web: ["Build a simple portfolio 🌐", "Learn CSS Grid", "Add interactivity with JS"],
  ai: ["Train a model 🤖", "Read ML basics", "Try Teachable Machine"],
  data: ["Visualize data in Sheets 📊", "Clean a dataset", "Learn Pandas basics"],
  design: ["Redesign a logo 🎨", "Try Figma", "Study color theory"],
  cyber: ["Watch hacking intro 🛡️", "Learn strong passwords", "Explore TryHackMe"],
  cloud: ["Read about AWS ☁️", "Try Google Cloud free tier", "Learn IaaS vs SaaS"],
  app: ["Build a to-do app 📱", "Read Flutter basics", "Test app builder tool"],
  iot: ["Sketch IoT idea 🔗", "Learn sensors", "Watch IoT basics video"],
  automation: ["Try Zapier ⚙️", "Write JS loop", "Automate task in Sheets"],
  management: ["Make project plan 📋", "Learn Agile", "Use Trello/Notion"],
  general: ["Explore a new tech 💡", "Watch TED Talk", "Read a tech blog"]
};

function getProgress() {
  return JSON.parse(localStorage.getItem("completedTasks")) || [];
}

function saveProgress(tasks) {
  localStorage.setItem("completedTasks", JSON.stringify(tasks));
}

function generateTasks() {
  const container = document.getElementById("taskContainer");
  container.innerHTML = "";

  const previousTasks = getProgress();
  const availableTasks = taskLibrary[userDomain];
  let newTasks = availableTasks.filter(t => !previousTasks.includes(t));

  if (newTasks.length === 0) {
    container.innerHTML = "<p>🎉 You’ve completed all tasks in this domain!</p>";
    return;
  }

  newTasks = newTasks.slice(0, 3);
  newTasks.forEach(task => {
    const div = document.createElement("div");
    div.classList.add("task-card");
    div.innerHTML = `<p>${task}</p><button class='done-btn'>✅ Mark Done</button>`;
    container.appendChild(div);
  });

  document.querySelectorAll(".done-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      const taskText = e.target.previousElementSibling.innerText;
      const completed = getProgress();
      if (!completed.includes(taskText)) {
        completed.push(taskText);
        saveProgress(completed);
      }
      e.target.innerText = "✔ Completed!";
      e.target.disabled = true;
    });
  });
}

document.getElementById("refreshBtn").addEventListener("click", generateTasks);
generateTasks();
