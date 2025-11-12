// === Load User Data ===
const userSkills = JSON.parse(localStorage.getItem("userSkills")) || {
  logic: 60, problem: 60, creativity: 60, teamwork: 60
};
const domain = localStorage.getItem("bestDomain") || "general";
const userName = localStorage.getItem("userName") || "Anonymous User";

// === Role Matching ===
const roles = {
  "Data Analyst": { logic: 80, problem: 70, creativity: 50 },
  "UX Designer": { logic: 50, problem: 60, creativity: 90 },
  "Project Manager": { logic: 60, problem: 80, creativity: 60 },
  "Software Developer": { logic: 85, problem: 85, creativity: 70 }
};

function recommendCareer(user) {
  let bestRole = "";
  let bestScore = 0;
  for (let role in roles) {
    let total = 0;
    for (let skill in user)
      total += Math.min(user[skill], roles[role][skill] || 0);
    if (total > bestScore) {
      bestScore = total;
      bestRole = role;
    }
  }
  return `${bestRole} – ${Math.round(bestScore / 3)}% fit`;
}

// === Display Career Fit ===
const careerResult = recommendCareer(userSkills);
document.getElementById("careerResult").innerText = "🎯 Career Fit: " + careerResult;

// === Skill Chart ===
new Chart(document.getElementById("skillChart"), {
  type: "radar",
  data: {
    labels: ["Logic", "Problem Solving", "Creativity", "Teamwork"],
    datasets: [
      {
        label: "Your Skill Profile",
        data: [
          userSkills.logic,
          userSkills.problem,
          userSkills.creativity,
          userSkills.teamwork
        ],
        fill: true,
        backgroundColor: "rgba(58,58,159,0.2)",
        borderColor: "#3a3a9f",
        pointBackgroundColor: "#3a3a9f"
      }
    ]
  },
  options: { scales: { r: { min: 0, max: 100 } } }
});

// === Domain Info ===
const emojiMap = {
  web: "🌐", ai: "🤖", data: "📊", design: "🎨", cyber: "🛡️",
  cloud: "☁️", app: "📱", iot: "🔗", automation: "⚙️", management: "📋"
};
document.getElementById("domainResult").innerText =
  `${emojiMap[domain] || "💡"} Recommended Tech Domain: ${domain.toUpperCase()}`;
document.getElementById("domainName").innerText = domain.toUpperCase();

// === Generate SkillPassport ID ===
const userId = "SP-" + Math.floor(100000 + Math.random() * 900000);
document.getElementById("uniqueId").innerText = `Unique ID: ${userId}`;
document.getElementById("careerFit").innerText = careerResult;

// === Update Name in Card ===
const nameField = document.querySelector(".passport-card p strong")?.parentNode;
if (nameField) {
  nameField.innerHTML = `<strong>Name:</strong> ${userName}`;
}

// === QR Code ===
const qr = new QRious({
  element: document.getElementById("qrCode"),
  value: `SkillPassport_ID:${userId}\nName:${userName}\nDomain:${domain}\nCareer:${careerResult}`,
  size: 120
});

// === Premium PDF Certificate Generator ===
const { jsPDF } = window.jspdf;
document.getElementById("downloadBtn").addEventListener("click", () => {
  const pdf = new jsPDF("landscape");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const center = pageWidth / 2;

  // Header
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(24);
  pdf.text("SkillPassport Digital ID Certificate", center, 30, { align: "center" });

  // Card background
  pdf.setDrawColor(100, 100, 255);
  pdf.setFillColor(240, 240, 255);
  pdf.roundedRect(30, 40, 230, 80, 5, 5, "F");

  // Info
  pdf.setFontSize(14);
  pdf.text("Name: " + userName, 40, 60);
  pdf.text("SkillPassport ID: " + userId, 40, 70);
  pdf.text("Tech Domain: " + domain.toUpperCase(), 40, 80);
  pdf.text("Career Fit: " + careerResult, 40, 90);
  pdf.text("Issued On: " + new Date().toLocaleDateString(), 40, 100);

  // QR Code
  const qrCanvas = document.getElementById("qrCode");
  const qrData = qrCanvas.toDataURL("image/png");
  pdf.addImage(qrData, "PNG", 200, 50, 40, 40);

  // Footer
  pdf.setFontSize(12);
  pdf.text("SkillPassport | Empowering Skills Through AI", center, 130, { align: "center" });

  // Save file
  const cleanName = userName.replace(/\s+/g, "_");
  pdf.save(`SkillPassport_ID_${cleanName}.pdf`);
});
