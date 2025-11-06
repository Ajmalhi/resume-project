// My Personal Information
let name = "Adrien J. Malhi";
let education = "Bachelor of Science in Business Management (Expected Graduation: December 2025)";
let experience = `
Valet Attendant - Royal Valet, Tulsa, OK (March 2023 - Present)
• Supervise five employees across twenty-five locations in Tulsa.
• Train and evaluate new hires; ensure $5M worth of vehicles are handled safely.
• Maintain excellent customer satisfaction and resolve conflicts.

Sales Associate - Kohl’s, Tulsa, OK (August 2021 - March 2023)
• Handled POS transactions, returns, and customer service.
• Assisted with credit card enrollments and promotional events.
`;

// Updating the HTML page content
document.getElementById("name").textContent = name;
document.getElementById("education").textContent = "Education: " + education;
document.getElementById("experience").textContent = "Experience: " + experience;

// Skills Array
let skills = [
  "Management",
  "Collaboration",
  "Interpersonal Communication",
  "Detail Oriented",
  "Leadership",
  "MS Office Suite",
  "Work Ethic",
  "Research",
  "Client Relations"
];

// Creating skills list dynamically
let skillsList = document.createElement("ul");
for (let i = 0; i < skills.length; i++) {
  let li = document.createElement("li");
  li.textContent = skills[i];
  skillsList.appendChild(li);
}
document.getElementById("skills").appendChild(skillsList);

// Fun Fact Button Function
function showFunFact() {
  alert("Fun Fact: I am a state champion runner up in Basketball!");
}

console.log("Hello, my name is " + name);
