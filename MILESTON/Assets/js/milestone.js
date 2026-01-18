const BASE_URL = "https://hustle-7c68d043.mileswebhosting.com/spacece/api";
const userId = localStorage.getItem("user_id");

let selectedChildId = null;
let selectedTaskId = null;

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", loadChildren);

// ===============================
// LOAD CHILDREN
// ===============================
async function loadChildren() {
  try {
    const res = await fetch(`${BASE_URL}/getAllChildren?userId=${userId}`);
    const data = await res.json();

    if (!data.status) return;

    const container = document.getElementById("childButtons");
    container.innerHTML = "";

    data.children.forEach((child, index) => {
      const btn = document.createElement("button");
      btn.className = "child-btn";
      btn.innerText = child.childName;

      btn.onclick = () => selectChild(child.childId, btn);

      container.appendChild(btn);

      if (index === 0) {
        selectChild(child.childId, btn);
      }
    });

  } catch (err) {
    console.error("Children load error", err);
  }
}

// ===============================
// SELECT CHILD
// ===============================
function selectChild(childId, btn) {
  selectedChildId = childId;
  localStorage.setItem("child_id", childId);

  document
    .querySelectorAll(".child-btn")
    .forEach(b => b.classList.remove("active"));

  btn.classList.add("active");

  loadMilestones();
}

// ===============================
// LOAD MILESTONES
// ===============================
async function loadMilestones() {
  try {
    const res = await fetch(
      `${BASE_URL}/milestoneTaskList?userId=${userId}&childId=${selectedChildId}`
    );
    const data = await res.json();

    const container = document.getElementById("milestoneTasks");
    container.innerHTML = "";

    if (!data.status) {
      container.innerHTML = "<p>No milestones found.</p>";
      return;
    }

    let completed = 0;
    const total = data.tasks.length;

    data.tasks.forEach(task => {
      if (task.status === "completed") completed++;

      const div = document.createElement("div");
      div.className = "task " + (task.status === "completed" ? "completed" : "");

      div.innerHTML = `
        <div class="task-info">
          <p>${task.task}</p>
          <span class="tag">${task.ageGroup}</span>
        </div>

        <div class="check ${task.status === "completed" ? "active" : ""}">
          ${task.status === "completed" ? "✓" : ""}
        </div>

        <div class="task-actions">
          ${
            task.status !== "completed"
              ? `<button onclick="markComplete(${task.taskId})">Complete</button>`
              : ""
          }
          <button onclick="openModal(${task.taskId})">Upload Video</button>
        </div>
      `;

      container.appendChild(div);
    });

    // Update completion UI
    document.getElementById("totalMilestones").innerText = total;
    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("completionCircle").innerText =
      `${completed}/${total}`;

  } catch (err) {
    console.error("Milestone load error", err);
  }
}

// ===============================
// MARK TASK COMPLETE
// ===============================
async function markComplete(taskId) {
  const formData = new FormData();
  formData.append("taskId", taskId);
  formData.append("status", "completed");

  try {
    const res = await fetch(
      `${BASE_URL}/updateTaskStatus?userId=${userId}&childId=${selectedChildId}`,
      {
        method: "POST",
        body: formData
      }
    );

    const data = await res.json();

    if (data.status) {
      loadMilestones();
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error("Task update error", err);
  }
}

// ===============================
// VIDEO UPLOAD
// ===============================
function openModal(taskId) {
  selectedTaskId = taskId;
  document.getElementById("videoModal").style.display = "block";
}

function closeModal() {
  document.getElementById("videoModal").style.display = "none";
  document.getElementById("taskVideo").value = "";
}

async function uploadVideo() {
  const video = document.getElementById("taskVideo").files[0];

  if (!video) {
    alert("Select a video");
    return;
  }

  const formData = new FormData();
  formData.append("userId", userId);
  formData.append("childId", selectedChildId);
  formData.append("taskId", selectedTaskId);
  formData.append("taskVideo", video);

  try {
    const res = await fetch(`${BASE_URL}/submitMilestoneTask`, {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    if (data.status) {
      alert("Video uploaded");
      closeModal();
    } else {
      alert(data.message);
    }

  } catch (err) {
    console.error("Video upload error", err);
  }
}
