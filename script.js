// Uso de la estructura de control if

// Función que evalúa el número ingresado
const comprobarNumero = () => {
  const numero = parseInt(document.getElementById("numero").value);
  let mensaje = "";

  if (numero > 0) {
    mensaje = `El número ${numero} es positivo ✅`;
  } else if (numero < 0) {
    mensaje = `El número ${numero} es negativo ❌`;
  } else if (numero === 0) {
    mensaje = "El número es cero ⚪";
  } else {
    mensaje = "Por favor ingresa un valor válido 🙏";
  }

  document.getElementById("resultado").textContent = mensaje;
};

// Evento del botón
document.getElementById("btnComprobar").addEventListener("click", comprobarNumero);