const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!enquiryForm.reportValidity()) {
    return;
  }

  formMessage.textContent = "This preview does not send enquiries yet. Connect the form to your enquiry service to receive submissions.";
});
