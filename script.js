// On small screens the navbar links sit in a collapsible menu:
// close it after a link is clicked, so the chosen section is not hidden behind it.

const navbarMenu = document.getElementById('navbar-menu');
const menuCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu, { toggle: false });

for (const link of navbarMenu.querySelectorAll('.nav-link')) {
  link.addEventListener('click', () => {
    if (navbarMenu.classList.contains('show')) {
      menuCollapse.hide();
    }
  });
}
