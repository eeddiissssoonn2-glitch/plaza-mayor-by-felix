const fs = require('fs');
const path = require('path');
const usuariosFile = path.join(__dirname, 'data', 'usuarios.json');

const loginContainer = document.getElementById('login-container');
const registroContainer = document.getElementById('registro-container');
const loginForm = document.getElementById('login-form');
const registroForm = document.getElementById('registro-form');
const registrarseLink = document.getElementById('registrarse');
const volverLoginLink = document.getElementById('volver-login');

// Cambiar entre login y registro
registrarseLink.addEventListener('click', () => {
  loginContainer.classList.add('hidden');
  registroContainer.classList.remove('hidden');
});

volverLoginLink.addEventListener('click', () => {
  registroContainer.classList.add('hidden');
  loginContainer.classList.remove('hidden');
});

// Leer usuarios existentes
function leerUsuarios() {
  if (!fs.existsSync(usuariosFile)) {
    fs.writeFileSync(usuariosFile, '[]');
  }
  const data = fs.readFileSync(usuariosFile);
  return JSON.parse(data);
}

// Guardar nuevo usuario
function guardarUsuario(usuarioNuevo) {
  const usuarios = leerUsuarios();
  usuarios.push(usuarioNuevo);
  fs.writeFileSync(usuariosFile, JSON.stringify(usuarios, null, 2));
}

// LOGIN
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value;
  const password = document.getElementById('password').value;
  const usuarios = leerUsuarios();

  const encontrado = usuarios.find(u => u.usuario === usuario && u.password === password);
  if (encontrado) {
    alert(`Bienvenido ${encontrado.usuario} (${encontrado.rol})`);
    // Aquí luego cargaremos la interfaz de restaurante
  } else {
    alert('Usuario o contraseña incorrectos.');
  }
});

// REGISTRO
registroForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nuevoUsuario = document.getElementById('nuevo-usuario').value;
  const nuevoPassword = document.getElementById('nuevo-password').value;
  const rol = document.getElementById('rol').value;

  const usuarios = leerUsuarios();
  const existe = usuarios.find(u => u.usuario === nuevoUsuario);

  if (existe) {
    alert('El usuario ya existe.');
    return;
  }

  guardarUsuario({ usuario: nuevoUsuario, password: nuevoPassword, rol });
  alert('Usuario registrado correctamente.');
  registroContainer.classList.add('hidden');
  loginContainer.classList.remove('hidden');
});
