// renderer.js — Manejo del login y registro
const fs = require('fs');
const path = require('path');
const { remote } = require('electron');

// Ruta al archivo de usuarios
const usersPath = path.join(__dirname, 'users.json');

// Si no existe el archivo users.json, lo crea
if (!fs.existsSync(usersPath)) {
  fs.writeFileSync(usersPath, JSON.stringify([]));
}

const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const msg = document.getElementById('message');

// Botón de inicio de sesión
loginBtn.addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  const users = JSON.parse(fs.readFileSync(usersPath));

  const found = users.find(u => u.username === username && u.password === password);

  if (found) {
    msg.textContent = "Acceso concedido ✅";
    setTimeout(() => {
      window.location = "menu.html"; // Redirige al panel principal
    }, 800);
  } else {
    msg.textContent = "Usuario o contraseña incorrectos ❌";
  }
});

// Botón de registro
registerBtn.addEventListener('click', () => {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  if (username === "" || password === "") {
    msg.textContent = "Completa todos los campos ⚠️";
    return;
  }

  let users = JSON.parse(fs.readFileSync(usersPath));

  // Evitar usuarios duplicados
  if (users.some(u => u.username === username)) {
    msg.textContent = "El usuario ya existe 🚫";
    return;
  }

  users.push({ username, password });
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
  msg.textContent = "Usuario registrado ✅";
});
