// Toggle mostrar/ocultar contraseña
const togglePassword = document.getElementById('togglePassword');
const passwordInput  = document.getElementById('password');
const eyeIcon        = document.getElementById('eyeIcon');

togglePassword?.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  eyeIcon.className  = isPassword ? 'bi bi-eye-slash' : 'bi bi-eye';
});

// Formulario de login
const loginForm  = document.getElementById('loginForm');
const loginAlert = document.getElementById('loginAlert');
const alertMsg   = document.getElementById('loginAlertMsg');

// Credenciales de demo
const DEMO_USER     = 'admin@miapp.com';
const DEMO_PASSWORD = '123456';

loginForm?.addEventListener('submit', function (e) {
  e.preventDefault();

  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!loginForm.checkValidity()) {
    loginForm.classList.add('was-validated');
    return;
  }

  if (email === DEMO_USER && password === DEMO_PASSWORD) {
    loginAlert.classList.add('d-none');
    window.location.href = 'index.html';
  } else {
    alertMsg.textContent = 'Correo o contraseña incorrectos.';
    loginAlert.classList.remove('d-none');
    loginAlert.classList.replace('alert-success', 'alert-danger');
  }
});
