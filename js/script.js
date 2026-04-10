const inputNombre = document.getElementById("inputNombre");
const inputCurso = document.getElementById("inputCurso");
const inputFecha = document.getElementById("inputFecha");

const nombreVista = document.getElementById("nombreVista");
const cursoVista = document.getElementById("cursoVista");
const fechaVista = document.getElementById("fechaVista");

/* 🔹 actualización en tiempo real */
inputNombre.addEventListener("input", () => {
  nombreVista.textContent = inputNombre.value || "Nombre del alumno";
});

inputCurso.addEventListener("input", () => {
  cursoVista.textContent = inputCurso.value || "---";
});

inputFecha.addEventListener("input", () => {
  fechaVista.textContent = inputFecha.value || "Fecha";
});

/* 🖨️ IMPRIMIR */
document.getElementById("btnImprimir").addEventListener("click", () => {
  window.print();
});

/* 📄 PDF */
document.getElementById("btnPDF").addEventListener("click", () => {
  const certificado = document.getElementById("certificado");

  const opciones = {
    margin: 0,
    filename: "certificado.pdf",
    image: { type: "jpeg", quality: 1 },
    html2canvas: { scale: 3, useCORS: true },
    jsPDF: { unit: "mm", format: "a4", orientation: "landscape" }
  };

  html2pdf().set(opciones).from(certificado).save();
});