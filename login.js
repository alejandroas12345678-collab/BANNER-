const formulario = document.getElementById('loginForm');

formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const u = document.getElementById('user').value;
    const p = document.getElementById('pass').value;

    if (u === "alejandro" && p === "12345") {
        alert("¡Bienvenido!");
    } else {
        alert("usuario incorrecto o contraseña incorrecta jose julian se va a enojar");
    }
});