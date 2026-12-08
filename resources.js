const FALLBACK_XML = `<?xml version="1.0" encoding="UTF-8"?>
<mathPracticeSystem course="Web Technology Lab" code="34261107">
  <student>
    <name>Saurav Kumar</name>
    <enrolmentNo>BTTC2601121</enrolmentNo>
    <section>B</section>
    <institute>Madhav Institute of Technology &amp; Science, Gwalior</institute>
  </student>
  <difficultyLevels>
    <level id="easy">
      <title>Easy Level</title>
      <numberRange>1 to 20</numberRange>
      <operations>Addition (+), Subtraction (-)</operations>
      <pointsPerCorrect>10</pointsPerCorrect>
    </level>
    <level id="medium">
      <title>Medium Level</title>
      <numberRange>1 to 60</numberRange>
      <operations>Addition (+), Subtraction (-), Multiplication (×)</operations>
      <pointsPerCorrect>20</pointsPerCorrect>
    </level>
    <level id="hard">
      <title>Hard Level</title>
      <numberRange>1 to 150</numberRange>
      <operations>Addition (+), Subtraction (-), Multiplication (×), Division (÷)</operations>
      <pointsPerCorrect>30</pointsPerCorrect>
    </level>
  </difficultyLevels>
</mathPracticeSystem>`;

const loadXmlBtn = document.getElementById("loadXmlBtn");
const xmlStatus = document.getElementById("xmlStatus");
const xmlLevelsBody = document.getElementById("xmlLevelsBody");
const rawXmlDisplay = document.getElementById("rawXmlDisplay");

function parseAndRenderXML(xmlString) {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "application/xml");
  const parseError = xmlDoc.querySelector("parsererror");

  if (parseError) {
    xmlStatus.className = "feedback-banner error";
    xmlStatus.textContent = "XML Error: Document is not well-formed.";
    return;
  }

  xmlStatus.className = "feedback-banner success";
  xmlStatus.textContent = "Verified: Well-formed XML parsed successfully via DOMParser!";

  rawXmlDisplay.textContent = xmlString;
  xmlLevelsBody.innerHTML = "";

  const levels = xmlDoc.querySelectorAll("level");
  levels.forEach((lvl) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${lvl.getAttribute("id")}</td>
      <td>${lvl.querySelector("title").textContent}</td>
      <td>${lvl.querySelector("numberRange").textContent}</td>
      <td>${lvl.querySelector("operations").textContent}</td>
      <td>${lvl.querySelector("pointsPerCorrect").textContent}</td>
    `;
    xmlLevelsBody.appendChild(row);
  });
}

async function initXmlViewer() {
  try {
    const response = await fetch("data/practice_config.xml");
    if (!response.ok) throw new Error("Local file fetch fallback");
    const xmlText = await response.text();
    parseAndRenderXML(xmlText);
  } catch (err) {
    parseAndRenderXML(FALLBACK_XML);
  }
}

loadXmlBtn.addEventListener("click", initXmlViewer);
initXmlViewer();
