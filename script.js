function login() {
    const user = document.getElementById("usuario").value.trim();
    const pass = document.getElementById("password").value.trim();

    // PROFESOR
    if (user === "profesor" && pass === "5") {
        window.location.href = "profesor.html";
        return;
    }

    // ALUMNOS (Alumno1 - Alumno95)
    if (user.startsWith("Alumno") && pass === "2") {
        const numero = parseInt(user.replace("Alumno", ""));

        if (!isNaN(numero) && numero >= 1 && numero <= 95) {
            window.location.href = "alumno.html";
            return;
        }
    }

    alert("Usuario o contraseña incorrectos");
}
// CONFIG
const colores = ["⚪", "🔴", "🟡", "🟠", "🔵"];
const valores = [0, 7, 8, 9, 10];
const letras = ["O", "A", "S", "R", "E"];

let intentos = 19;
let alumnos = 95;
let unidades = 12;

let data = {};

// GENERAR TABLA
function cargarTabla() {
  let materia = document.getElementById("materia").value;

  if (!data[materia]) {
    data[materia] = [];

    for (let i = 0; i < alumnos; i++) {
      let fila = [];
      for (let j = 0; j < unidades; j++) {
        fila.push({color:0, intento:0});
      }
      data[materia].push(fila);
    }
  }

  let html = "<table><tr><th>Alumno</th>";

  for (let i = 1; i <= unidades; i++) {
    html += `<th>U${i}</th>`;
  }

  html += "<th>Calificación</th></tr>";

  data[materia].forEach((fila, i) => {
    html += `<tr><td>A${i+1}</td>`;

    fila.forEach((celda, j) => {
      let c = colores[celda.color];
let sup = toSup(celda.intento);
let letra = letras[celda.color];

html += `<td onclick="cambiar('${materia}',${i},${j})">
  ${c}${sup}<br>
  <small>(${letra})</small>
</td>`;
    });

    let cal = calcular(fila);

    html += `<td class="calificacion">${cal}</td></tr>`;
  });

  html += "</table>";

  document.getElementById("tabla").innerHTML = html;
}

// CAMBIAR COLOR + INTENTO
function cambiar(materia, i, j) {
  let celda = data[materia][i][j];

  celda.color++;

  if (celda.color >= colores.length) {
    celda.color = 0;
    celda.intento++;
  }

  if (celda.intento > intentos) celda.intento = intentos;

  cargarTabla();
}

// SUPERÍNDICES
function toSup(n) {
  const sup = ["⁰","¹","²","³","⁴","⁵","⁶","⁷","⁸","⁹"];
  return n.toString().split("").map(d => sup[d]).join("");
}

// CALCULAR
function calcular(fila) {
  let completa = fila.every(c => c.intento > 0 || c.color > 0);

  if (!completa) return "****";

  let suma = 0;

  fila.forEach(c => {
    suma += valores[c.color];
  });

  let prom = Math.floor(suma / unidades);

  let colorFinal = colores[valores.indexOf(prom)];

  let colorTexto = (prom === 0) ? "black" : "white";

  return `<span style="color:${colorTexto}">${colorFinal} ${prom}</span>`;
}

// GUARDAR
function guardar() {
  localStorage.setItem("datos", JSON.stringify(data));
  alert("Guardado");
}

// SALIR
function salir() {
  window.location = "index.html";
}

// CARGAR DATOS
window.onload = () => {
  let guardado = localStorage.getItem("datos");
  if (guardado) data = JSON.parse(guardado);

  if (document.getElementById("tabla")) {
    cargarTabla();
  }
};
// =====================
// MODO ALUMNO
// =====================

// llenar select alumnos
function cargarAlumnosSelect() {
  let select = document.getElementById("numAlumno");
  if (!select) return;

  select.innerHTML = "";

  for (let i = 1; i <= alumnos; i++) {
    let op = document.createElement("option");
    op.value = i - 1;
    op.text = "A" + i;
    select.appendChild(op);
  }
}

// mostrar datos alumno
function verAlumno() {
  let materia = document.getElementById("materia")?.value;
  let idx = document.getElementById("numAlumno")?.value;

  if (!materia || idx === null) return;

  if (!data[materia]) {
    document.getElementById("vistaAlumno").innerHTML = "Sin datos";
    return;
  }

  let fila = data[materia][idx];

  let html = "<table><tr>";

  for (let i = 1; i <= unidades; i++) {
    html += `<th>U${i}</th>`;
  }

  html += "<th>Calificación</th></tr><tr>";

  fila.forEach(celda => {
    let c = colores[celda.color];
    let sup = toSup(celda.intento);
    let letra = letras[celda.color];

    html += `<td>
      ${c}${sup}<br>
      <small>(${letra})</small>
    </td>`;
  });

  let cal = calcular(fila);

  html += `<td class="calificacion">${cal}</td></tr></table>`;

  document.getElementById("vistaAlumno").innerHTML = html;
}

// inicializar alumno
window.addEventListener("load", () => {
  if (document.getElementById("numAlumno")) {
    cargarAlumnosSelect();
    verAlumno();
  }
});