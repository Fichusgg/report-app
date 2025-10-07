async function apiSubmitReport(data) {
  try {
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    return await res.json();
  } catch (err) {
    console.error("API Error:", err);
    return { success: false, error: err.message };
  }
}

async function apiFetchMyReports() {
  try {
    const res = await fetch("/api/reports");
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch reports:", err);
    return [];
  }
}
    