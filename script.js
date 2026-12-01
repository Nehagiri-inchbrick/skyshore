const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
const enquiryForm = document.querySelector("#enquiry-form");
const formMessage = document.querySelector("#form-message");
const enquiryPanel = document.querySelector("#enquire");
const enquiryPanelParent = enquiryPanel.parentNode;
const enquiryPanelNextSibling = enquiryPanel.nextSibling;
const enquiryDialog = document.querySelector("#enquiry-dialog");
const enquiryDialogContent = document.querySelector("#enquiry-dialog-content");
const enquiryDialogClose = document.querySelector(".enquiry-dialog-close");
let activeEnquiryOpener;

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

document.querySelectorAll("[data-enquiry-open]").forEach((opener) => {
  opener.addEventListener("click", (event) => {
    event.preventDefault();
    activeEnquiryOpener = opener;
    enquiryDialogContent.append(enquiryPanel);
    enquiryDialog.showModal();
    enquiryForm.querySelector("input").focus();
  });
});

enquiryDialogClose.addEventListener("click", () => enquiryDialog.close());

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && enquiryDialog.open) {
    event.preventDefault();
    enquiryDialog.close();
  }
});

enquiryDialog.addEventListener("click", (event) => {
  if (event.target === enquiryDialog) {
    enquiryDialog.close();
  }
});

enquiryDialog.addEventListener("close", () => {
  if (enquiryDialog.open) {
    return;
  }

  enquiryPanelParent.insertBefore(enquiryPanel, enquiryPanelNextSibling);
  activeEnquiryOpener?.focus();
  activeEnquiryOpener = null;
});

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!enquiryForm.reportValidity()) {
    return;
  }

  formMessage.textContent = "This preview does not send enquiries yet. Connect the form to your enquiry service to receive submissions.";
});
