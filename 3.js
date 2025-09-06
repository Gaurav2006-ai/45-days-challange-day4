function addSkill() {
  const skill = document.getElementById("skill").value.trim();
  const proficiency = document.getElementById("proficiency").value;
  const experience = document.getElementById("experience").value;

  if (!skill || !proficiency || experience === "") {
    alert("Please fill in all fields.");
    return;
  }

  const skillList = document.getElementById("skillList");

  const skillItem = document.createElement("div");
  skillItem.className = "skill-item";
  skillItem.innerHTML = `
    <strong>Skill:</strong> ${skill} <br>
    <strong>Proficiency:</strong> ${proficiency} <br>
    <strong>Experience:</strong> ${experience} year(s)
  `;

  skillList.appendChild(skillItem);
  resetForm();
}

function resetForm() {
  document.getElementById("skill").value = "";
  document.getElementById("proficiency").value = "";
  document.getElementById("experience").value = "";
}
