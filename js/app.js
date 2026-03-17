/*
  SP26 Web Technologies — Week 2, Lec 2
  Optional helper JS (students can IGNORE this file in Week 2):
  - Sets the minimum allowed date for the visit (no past dates)
  - Live character counter for the medical notes textarea
  - Friendly validity messages for pattern-based inputs
*/

(function () {
  const visitDate = document.querySelector("#visitDate");
  const note = document.querySelector("#medicalNote");
  const noteCount = document.querySelector("#noteCount");

  const cnicLast4 = document.querySelector("#cnicLast4");
  const phone = document.querySelector("#phone");
  const emergencyPhone = document.querySelector("#emergencyPhone");

  // Set min date to today (local date) so past dates can't be selected
  if (visitDate) {
    const today = new Date();
    const yyyy = String(today.getFullYear());
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    visitDate.min = `${yyyy}-${mm}-${dd}`;
  }

  // Live character count for textarea
  if (note && noteCount) {
    const max = parseInt(note.getAttribute("maxlength") || "0", 10);
    const update = () => {
      const used = note.value.length;
      noteCount.textContent = max ? `${used}/${max}` : String(used);
    };
    note.addEventListener("input", update);
    update();
  }

  // Friendly validity messages (keeps native validation)
  const setPatternMessage = (el, msg) => {
    if (!el) return;
    el.addEventListener("invalid", () => {
      if (el.validity.patternMismatch) el.setCustomValidity(msg);
    });
    el.addEventListener("input", () => el.setCustomValidity(""));
  };

  setPatternMessage(cnicLast4, "Please enter exactly 4 digits (e.g., 1234).");
  setPatternMessage(phone, "Use 11 digits in this format: 03XXXXXXXXX.");
  setPatternMessage(
    emergencyPhone,
    "Use 11 digits in this format: 03XXXXXXXXX.",
  );
})();
