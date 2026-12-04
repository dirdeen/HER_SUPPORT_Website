
import { supabase } from "./supabase-config.js";

const form = document.getElementById("mentor-booking-form");
const status = document.getElementById("booking-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  status.style.display = "block";
  status.textContent = "Submitting your request...";

  const categoryName = document.getElementById("book-category").value;

  try {
    const { data: category, error: categoryError } = await supabase
      .from("mentor_categories")
      .select("id")
      .eq("name", categoryName)
      .single();

    if (categoryError) throw categoryError;

    const { error } = await supabase
      .from("mentor_bookings")
      .insert({
        requester_name: document.getElementById("book-name").value.trim(),
        mentor_category_id: category.id,
        contact_method: document.getElementById("book-method").value,
        contact_value: document.getElementById("book-contact").value.trim(),
        preferred_date: document.getElementById("book-date").value || null,
        preferred_time: document.getElementById("book-time").value,
        request_message: document.getElementById("book-note").value.trim(),
        consent_to_contact: document.getElementById("book-consent").checked
      });

    if (error) throw error;

    status.textContent = "Your booking request was saved. Email notifications are not configured, so the coordinator has not been emailed.";
    form.reset();

  } catch (error) {
    console.error(error);
    status.textContent = "We could not submit your request. Please try again.";
  }
});
