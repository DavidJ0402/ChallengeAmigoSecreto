// Lista de participantes (antes: amigos)
let participantes = [];

// Cache de elementos del DOM
const $lista = document.querySelector("#listaAmigos");
const $resultado = document.querySelector("#resultado");
const $input = document.querySelector("#amigo");

const esNombreValido = (texto) => /^[\p{L}\s]+$/u.test(texto);

// Evitar duplicados (comparación case-insensitive)
const yaExiste = (nombre) =>
  participantes.some(n => n.toLocaleLowerCase() === nombre.toLocaleLowerCase());

function agregarAmigo() {
  const nombre = $input.value.trim();

  if (!nombre) {
    alert("Por favor, inserta un nombre.");
    $input.focus();
    return;
  }

  if (!esNombreValido(nombre)) {
    alert("Ingresa un nombre válido (solo letras y espacios).");
    $input.select();
    return;
  }

  if (yaExiste(nombre)) {
    alert("Ese nombre ya está en la lista.");
    $input.select();
    return;
  }

  participantes.push(nombre);
  mostrarLista();
  $input.value = "";
  $input.focus();
  $resultado.innerHTML = "";
}

function mostrarLista() {
  if (participantes.length === 0) {
    $lista.innerHTML = `<li><em>No hay participantes aún</em></li>`;
    return;
  }

  $lista.innerHTML = participantes
    .map((n, i) => `<li>${i + 1}. ${n}</li>`)
    .join("");
}

function sortearAmigo() {
  if (participantes.length === 0) {
    alert("Agrega al menos un nombre antes de sortear.");
    $input.focus();
    return;
  }

  const indice = Math.floor(Math.random() * participantes.length);
  const elegido = participantes[indice];

  $resultado.innerHTML = `<li>🎉 ¡El amigo secreto es <strong>${elegido}</strong>!</li>`;
}
mostrarLista();
