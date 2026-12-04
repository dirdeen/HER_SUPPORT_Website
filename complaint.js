import { supabase } from "./supabase-config.js";

const form = document.getElementById("complaint-form");
const status = document.getElementById("complaint-status");
const safeContactMethod = document.getElementById("safe-contact-method");
const safeContactGroup = document.getElementById("safe-contact-value-group");
const safeContactValue = document.getElementById("safe-contact-value");

function showStatus(message) {
  if (!status) return;
  status.textContent = message;
  status.style.display = "block";
}

function updateSafeContactFields() {
  if (!safeContactMethod || !safeContactGroup || !safeContactValue) return;

  const method = safeContactMethod.value;
  const needsContactValue = method !== "none";
  safeContactGroup.hidden = !needsContactValue;
  safeContactValue.required = needsContactValue;
  safeContactValue.type = method === "email" ? "email" : method === "phone" ? "tel" : "text";

  if (!needsContactValue) safeContactValue.value = "";
}

safeContactMethod?.addEventListener("change", updateSafeContactFields);
updateSafeContactFields();

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  const submitButton = document.getElementById("complaint-submit-button");
  if (submitButton) submitButton.disabled = true;
  showStatus("Submitting your complaint...");

  const contactMethod = safeContactMethod.value;
  const location = document.getElementById("location").value.trim();
  const incidentDetails = document.getElementById("details").value.trim();

  try {
    const { error } = await supabase.from("complaints").insert({
      preferred_name: document.getElementById("preferred-name").value.trim() || null,
      safe_contact_method: contactMethod,
      safe_contact_value: contactMethod === "none"
        ? null
        : safeContactValue.value.trim() || null,
      incident_category: document.getElementById("incident").value,
      incident_description: `Place or context:
${location}

What happened:
${incidentDetails}`,
      incident_date: document.getElementById("incident-date").value || null,
      immediate_safety_concern: document.getElementById("immediate-safety-concern").checked,
      consent_acknowledged: document.getElementById("consent-acknowledged").checked
    });

    if (error) throw error;

    form.reset();
    updateSafeContactFields();
    showStatus("Your complaint was submitted and saved. Email notifications are not configured, so the coordinator has not been emailed.");
  } catch (error) {
    console.error("Complaint submission failed:", error?.message ?? "Unknown error");
    showStatus("We could not submit your complaint. Your entries are still here; please try again.");
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
