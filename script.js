
document.addEventListener("DOMContentLoaded", function() {
    // botón de Log In
    var loginBtn = document.getElementById("loginBtn");
    if (loginBtn) {
      loginBtn.addEventListener("click", function() {
        var usuario = document.getElementById("usuario").value;
        var password = document.getElementById("password").value;
        console.log("Log In:", "Usuario: " + usuario, "Contraseña: " + password);
      });
    }
  });
  
  // Formulario de registro

function validarRegistro() {
    var nombre = document.getElementById("nombre").value;
    var apellido = document.getElementById("apellido").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("passRegistro").value;
    
    var estrato = document.getElementById("estrato").value;
    var fechaNacimiento = document.getElementById("fechaNacimiento").value;
    var grupoSanguineo = document.getElementById("grupoSanguineo").value;
    var generoSeleccionado = document.querySelector('input[name="genero"]:checked');
    var genero = generoSeleccionado ? generoSeleccionado.value : "";
    var checks = document.querySelectorAll('input[type="checkbox"]:checked');
    var actividades = [];
    checks.forEach((c) => actividades.push(c.value));
  
    var regexEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    var regexPass = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]{8,}$/;
  
    if (!regexEmail.test(email)) {
      alert("Correo inválido");
      return false;
    }
    if (!regexPass.test(pass)) {
      alert("La contraseña debe tener al menos 8 caracteres, una mayúscula, un número y un símbolo especial.");
      return false;
    }
  
    alert(
      "Registro exitoso!\n" +
      "Nombre: " + nombre + "\n" +
      "Apellido: " + apellido + "\n" +
      "Correo: " + email + "\n" +
      "Estrato: " + (estrato || "No definido") + "\n" +
      "Fecha Nacimiento: " + fechaNacimiento + "\n" +
      "Grupo Sanguíneo: " + (grupoSanguineo || "No definido") + "\n" +
      "Género: " + (genero || "No definido") + "\n" +
      "Actividades: " + (actividades.length > 0 ? actividades.join(", ") : "Ninguna")
    );
    return false;
  }
  // Cambiar el tamaño de la letra
let tamanoActual = 16; // px
function cambiarTamanoLetra() {
  // Posibles tamaños
  const tamanos = [16, 18, 20];
  // Busca el siguiente índice
  let index = tamanos.indexOf(tamanoActual);
  index = (index + 1) % tamanos.length;
  tamanoActual = tamanos[index];

  // Aplica el tamaño a todo el body (o a secciones específicas)
  document.body.style.fontSize = tamanoActual + "px";
}

// Cambiar color de la letra
const coloresLetra = ["#000", "#007bff", "red"];
let indiceColorLetra = 0;
function cambiarColorLetra() {
  indiceColorLetra = (indiceColorLetra + 1) % coloresLetra.length;
  document.body.style.color = coloresLetra[indiceColorLetra];
}
// Función para mostrar el término de búsqueda
document.addEventListener("DOMContentLoaded", function() {
    const searchForm = document.getElementById("searchForm");
    
    if (searchForm) {
      searchForm.addEventListener("submit", function(event) {
        event.preventDefault(); // Evita que se recargue la página
        const searchInput = searchForm.querySelector('input[type="search"]');
        console.log("Búsqueda:", searchInput.value);
      });
    }
  });
  
  