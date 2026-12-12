const toggle = document.querySelector('.menu-toggle');
const menu = toggle.closest('aside');
function expandMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close ×' : '☰ Menu';
}
toggle.addEventListener('click', () => expandMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', event => {
  if (event.target.closest('li button')) {
    expandMenu(false);
    window.scrollTo(0, 0);
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    expandMenu(false);
    toggle.focus();
  }
});
const total = document.getElementById('posTotal');
if (total) {
  const updateTicket = () => {
    document.getElementById('ticketAmount').textContent = total.textContent;
  };
  new MutationObserver(updateTicket).observe(total, { childList: true });
  updateTicket();
}

const demo = document.getElementById('openDemo');
if (window.demoAvailable) {
  demo.hidden = false;
  demo.addEventListener('click', () => {
    if (document.getElementById('adminDashboard')) {
      localStorage.setItem('spicyhub_saas_token', 'spicyhub_admin_local_token');
    } else {
      localStorage.removeItem('spicyhub_staff_session');
      localStorage.removeItem('spicyhub_tenant');
      localStorage.setItem('spicyhub_tenant_token', 'spicyhub_master_local_token');
    }
    location.reload();
  });
}
