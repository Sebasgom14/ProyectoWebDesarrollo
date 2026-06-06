const sidebar        = document.getElementById('sidebar');
const toggleBtn      = document.getElementById('toggleSidebar');
const closeBtn       = document.getElementById('closeSidebar');
const overlay        = document.getElementById('sidebarOverlay');

function openSidebar() {
  sidebar.classList.add('show');
  overlay.classList.remove('d-none');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('show');
  overlay.classList.add('d-none');
  document.body.style.overflow = '';
}

toggleBtn?.addEventListener('click', openSidebar);
closeBtn?.addEventListener('click', closeSidebar);
overlay?.addEventListener('click', closeSidebar);

// Marcar link activo en el sidebar
document.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('click', function () {
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    this.classList.add('active');
    if (window.innerWidth < 992) closeSidebar();
  });
});
