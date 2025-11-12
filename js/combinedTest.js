document.getElementById("combinedForm").addEventListener("submit", e => {
  e.preventDefault();

  // ===== Store User Name =====
  const userName = document.getElementById("username").value.trim();
  localStorage.setItem("userName", userName);

  // ===== Skill Scores =====
  const userSkills = {
    logic: parseInt(document.querySelector('input[name="logic"]:checked').value),
    problem: parseInt(document.querySelector('input[name="problem"]:checked').value),
    creativity: parseInt(document.querySelector('input[name="creativity"]:checked').value),
    teamwork: parseInt(document.querySelector('input[name="teamwork"]:checked').value)
  };
  localStorage.setItem("userSkills", JSON.stringify(userSkills));

  // ===== Domain Scores =====
  const domainScores = {
    web: 0, ai: 0, data: 0, design: 0,
    cyber: 0, cloud: 0, app: 0,
    iot: 0, automation: 0, management: 0
  };

  const formData = new FormData(e.target);
  for (let [, value] of formData.entries()) {
    if (domainScores[value] !== undefined) domainScores[value] += 1;
  }

  const bestDomain = Object.keys(domainScores)
    .reduce((a, b) => domainScores[a] > domainScores[b] ? a : b, "general");

  localStorage.setItem("bestDomain", bestDomain);

  // Redirect to dashboard
  window.location.href = "dashboard.html";
});
