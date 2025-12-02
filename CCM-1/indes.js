// Archivo: script.js
// Credenciales de ejemplo (en una app real esto NO debe hacerse en el cliente)
const CREDENTIALS = {
username: 'admin',
password: '1234'
};


const form = document.getElementById('loginForm');
const message = document.getElementById('message');


form.addEventListener('submit', function (e) {
e.preventDefault();
message.textContent = '';
message.className = '';


const username = document.getElementById('username').value.trim();
const password = document.getElementById('password').value;


if (!username || !password) {
message.textContent = 'Por favor completa ambos campos.';
message.classList.add('error');
return;
}


// Validación simple en cliente
if (username === CREDENTIALS.username && password === CREDENTIALS.password) {
message.textContent = 'Inicio de sesión correcto. Redirigiendo...';
message.classList.add('success');
// Aquí podrías redirigir: window.location.href = '/dashboard.html';
} else {
message.textContent = 'Usuario o contraseña incorrectos.';
message.classList.add('error');
}
});