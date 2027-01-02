document.querySelectorAll("a.menu-link").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});
document.addEventListener("click", (event) => {
  const link = event.target.closest(".click-prevent");
  if (link) {
    event.preventDefault();
  }
});
function showHideSupportmeMenu() {
  const supportmeCheckbox = document.getElementById("supportme-checkbox");
  if (supportmeCheckbox) {
    supportmeCheckbox.checked = !supportmeCheckbox.checked;
  }
}
function showHideMobileMenu() {
  const mobileMenuCheckbox = document.getElementById("mobileMenu-checkbox");
  const supportmeCheckbox = document.getElementById("supportme-checkbox");
  if (supportmeCheckbox && supportmeCheckbox.checked) {
    supportmeCheckbox.checked = false;
  }
  if (mobileMenuCheckbox) {
    if (
      !mobileMenuCheckbox.checked &&
      window.window.appState.scroll.isScrolling
    )
      skipScrolling();

    mobileMenuCheckbox.checked = !mobileMenuCheckbox.checked;
  }
}
window.addEventListener("load", function () {
  setTimeout(() => {
    reloadRoboto();
  }, 400);
  initApp();
  goTo();
});
