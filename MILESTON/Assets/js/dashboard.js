// ===============================
// CONFIG
// ===============================
const BASE_URL = "https://hustle-7c68d043.mileswebhosting.com/spacece/api";
const userId = localStorage.getItem("user_id");

let selectedChildId = null;

// ===============================
// INIT DASHBOARD
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  loadChildren();
});

// ===============================
// LOAD ALL CHILDREN
// ===============================
async function loadChildren() {
  try {
    const res = await fetch(`${BASE_URL}/getAllChildren?userId=${userId}`);
    const data = await res.json();

    if (!data.status) return;

    const childSwitch = document.getElementById("childSwitch");
    childSwitch.innerHTML = "";

    data.children.forEach((child, index) => {
      const img = document.createElement("img");
      img.src = child.image;
      img.alt = child.childName;
      img.onclick = () => selectChild(child.childId);
      childSwitch.appendChild(img);

      if (index === 0) {
        selectChild(child.childId);
      }
    });

    // Add child button
    const addBtn = document.createElement("a");
    addBtn.href = "child/add_child.php";
    addBtn.className = "add-child";
    addBtn.innerText = "+";
    childSwitch.appendChild(addBtn);

  } catch (err) {
    console.error("Load children error", err);
  }
}

// ===============================
// SELECT CHILD
// ===============================
async function selectChild(childId) {
  selectedChildId = childId;
  loadChildDetails();
  loadMilestones();
}

// ===============================
// LOAD CHILD DETAILS
// ===============================
async function loadChildDetails() {
  try {
    const res = await fetch(
      `${BASE_URL}/getChildDetails?userId=${userId}&childId=${selectedChildId}`
    );
    const data = await res.json();

    if (!data.status) return;

    const c = data.child;

    document.getElementById("childNameAge").innerHTML =
      `<b>Name:</b> ${c.name}`;

    document.getElementById("childCenter").innerHTML =
      `Center: SpaceECE`;

    document.getElementById("displayData").innerHTML =
      `Height: ${c.height}cm | Weight: ${c.weight}kg`;

    drawGrowthChart(c.height, c.weight);

  } catch (err) {
    console.error("Child details error", err);
  }
}

// ===============================
// UPDATE HEIGHT & WEIGHT
// ===============================
async function updateData() {
  const height = document.getElementById("heightInput").value;
  const weight = document.getElementById("weightInput").value;

  if (!height || !weight) {
    alert("Enter height and weight");
    return;
  }

  const formData = new FormData();
  formData.append("userId", userId);
  formData.append("childId", selectedChildId);
  formData.append("height", height);
  formData.append("weight", weight);

  try {
    const res = await fetch(`${BASE_URL}/updateChildGrowth`, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.status) {
      alert("Growth updated");
      loadChildDetails();
      document.getElementById("heightInput").value = "";
      document.getElementById("weightInput").value = "";
    } else {
      alert(data.message);
    }
  } catch (err) {
    console.error("Growth update error", err);
  }
}

// ===============================
// LOAD MILESTONE COUNT
// ===============================
async function loadMilestones() {
  try {
    const res = await fetch(
      `${BASE_URL}/milestoneTaskList?userId=${userId}&childId=${selectedChildId}`
    );
    const data = await res.json();

    if (!data.status) return;

    const total = data.tasks.length;
    const completed = data.tasks.filter(t => t.status === "completed").length;

    document.getElementById("milestoneCount").innerText =
      `${completed}/${total}`;

  } catch (err) {
    console.error("Milestone error", err);
  }
}

// ===============================
// SIMPLE GROWTH CHART (CANVAS)
// ===============================
function drawGrowthChart(height, weight) {
  const canvasId = "growthChart";

  let canvas = document.getElementById(canvasId);
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = canvasId;
    canvas.width = 500;
    canvas.height = 250;
    document.querySelector(".growth-wrapper").prepend(canvas);
  }

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Axis
  ctx.beginPath();
  ctx.moveTo(40, 10);
  ctx.lineTo(40, 220);
  ctx.lineTo(480, 220);
  ctx.strokeStyle = "#333";
  ctx.stroke();

  // Height bar
  ctx.fillStyle = "#ff9800";
  ctx.fillRect(120, 220 - height, 50, height);

  // Weight bar
  ctx.fillStyle = "#ffc107";
  ctx.fillRect(260, 220 - weight * 10, 50, weight * 10);

  ctx.fillStyle = "#000";
  ctx.fillText("Height", 125, 240);
  ctx.fillText("Weight", 265, 240);
}