async function fetchEvaluations() {
  const res = await fetch("/evaluations?limit=10");
  const data = await res.json();
  const el = document.getElementById("history");

  if (!data.ok) {
    el.innerText = "Error loading history";
    return;
  }
  if (data.items.length === 0) {
    el.innerText = "No previous evaluations yet.";
    return;
  }

  el.innerHTML = data.items
    .map(item => {
      const created = new Date(item.createdAt).toLocaleString();
      return `
        <div class="eval-item">
          <div class="small">${created} — ${item.meta?.userEmail || "anonymous"}</div>
          <summary>Resume Preview</summary>
          <div><em>${escapeHtml(item.resumeText.slice(0, 120))}...</em></div>
          <details>
            <summary>View Feedback</summary>
            <div class="feedback">${escapeHtml(item.feedback)}</div>
          </details>
        </div>
      `;
    })
    .join("");
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function formatFeedback(text) {
  const sections = text
    .split(/(?:\*\*|##|###)\s*/g)
    .filter(line => line.trim())
    .map(line => `<div style="margin-bottom:12px;">${escapeHtml(line)}</div>`)
    .join("");

  return `
    <h3 style="color:#2563eb;">✨ AI Evaluation Summary</h3>
    <div>${sections}</div>
  `;
}


document.getElementById("evaluateBtn").addEventListener("click", async () => {
  const resumeText = document.getElementById("resume").value.trim();
  const userEmail = document.getElementById("email").value.trim();
  const feedbackBox = document.getElementById("feedback");

  if (!resumeText) {
    alert("Please paste a resume first.");
    return;
  }
  document.getElementById("loadingSpinner").style.display = "block";


  feedbackBox.style.opacity = "0.6";
  feedbackBox.innerText = "⏳ Evaluating your resume... please wait.";

  try {
    const res = await fetch("/evaluate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resumeText, userEmail }),
    });
    const data = await res.json();

    if (!data.ok) {
      feedbackBox.innerText = "❌ Error: " + (data.error || "unknown error");
      feedbackBox.style.opacity = "1";
      return;
    }

    const formatted = formatFeedback(data.feedback);
feedbackBox.innerHTML = formatted;

    feedbackBox.style.opacity = "1";
    await fetchEvaluations();
  } catch (err) {
    feedbackBox.innerText = "❌ Network error. Please try again.";
    feedbackBox.style.opacity = "1";
  }
});

fetchEvaluations();
