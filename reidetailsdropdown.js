const detailsButton = document.querySelector(".check-relationship");
const detailsDropdown = document.querySelector("#rei-details-dropdown");
detailsButton.addEventListener("click", () => {
const isOpen = detailsDropdown.hidden;
detailsDropdown.hidden = !isOpen;
detailsButton.textContent = isOpen
? "Details"
: "Details";
detailsButton.setAttribute("aria-expanded", String(isOpen));

});