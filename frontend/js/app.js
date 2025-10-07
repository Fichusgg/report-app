let reportData = {};

function goToScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

function saveStep1() {
  const form = document.getElementById("reportFormStep1");
  reportData = { ...reportData, ...Object.fromEntries(new FormData(form)) };
  goToScreen("screen-report-step2");
}

function toggleAnonymous() {
  if (document.getElementById("anonymousCheck").checked) {
    document.querySelector("#reportFormStep2 input[name='name']").disabled = true;
    document.querySelector("#reportFormStep2 input[name='email']").disabled = true;
  } else {
    document.querySelector("#reportFormStep2 input[name='name']").disabled = false;
    document.querySelector("#reportFormStep2 input[name='email']").disabled = false;
  }
}

function goToReview() {
  const form = document.getElementById("reportFormStep2");
  reportData = { ...reportData, ...Object.fromEntries(new FormData(form)) };

  let reviewHtml = `
    <p><b>📍 Location:</b> ${reportData.address}</p>
    <p><b>🏷️ Category:</b> ${reportData.category}</p>
    <p><b>📝 Description:</b> ${reportData.report_text}</p>
    <p><b>👤 Name:</b> ${reportData.name || "Anonymous"}</p>
    <p><b>📧 Email:</b> ${reportData.email || "Not provided"}</p>
  `;
  document.getElementById("reviewContent").innerHTML = reviewHtml;

  goToScreen("screen-report-review");
}

async function submitReport() {
  const res = await apiSubmitReport(reportData);
    if (res.id) {   // if backend returned a report ID, assume success
        goToScreen("screen-confirmation");
    } else {
        alert("Failed to submit report: " + (res.error || "Unknown error"));
    }
}

async function loadMyReports() {
  try {
    const res = await fetch("/api/reports");
    const reports = await res.json(); // raw array

    const tbody = document.getElementById("myReportsTable");
    tbody.innerHTML = '';

    reports.forEach(r => {
      const tr = document.createElement("tr");

      // Map backend fields to table columns
      tr.innerHTML = `
        <td>${r.id}</td>
        <td>${r.category || 'General'}</td> <!-- If you don't have category, default -->
        <td style="white-space: pre-wrap;">${r.report_text || ''}</td>
        <td>${r.status || 'Pending'}</td> <!-- If no status, default to Pending -->
        <td>${new Date(r.created_at).toLocaleString()}</td>
      `;

      tbody.appendChild(tr);
    });
  } catch (err) {
    console.error("Failed to load my reports:", err);
  }
}

loadMyReports();

