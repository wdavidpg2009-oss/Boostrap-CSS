// ===== script.js =====

// Abrir / cerrar todos los temas
const panelesTemas = document.querySelectorAll('#temasCss .accordion-collapse');
document.getElementById('abrirTodo').addEventListener('click', () => {
  panelesTemas.forEach(p => {
    // Quitar data-bs-parent permite tener varios paneles abiertos a la vez
    p.removeAttribute('data-bs-parent');
    bootstrap.Collapse.getOrCreateInstance(p, { toggle: false }).show();
  });
});
document.getElementById('cerrarTodo').addEventListener('click', () => {
  panelesTemas.forEach(p => bootstrap.Collapse.getOrCreateInstance(p, { toggle: false }).hide());
});

// 2.4 Especificidad
const espTexto = document.getElementById('espec-id');
const espGanador = document.getElementById('espec-ganador');
document.getElementById('espQuitarId').addEventListener('click', () => {
  espTexto.removeAttribute('id');
  espGanador.textContent = 'la clase (verde azulado)';
});
document.getElementById('espEnLinea').addEventListener('click', () => {
  espTexto.style.color = '#b3261e';
  espGanador.textContent = 'el estilo en línea (rojo)';
});
document.getElementById('espReiniciar').addEventListener('click', () => {
  espTexto.id = 'espec-id';
  espTexto.style.color = '';
  espGanador.textContent = 'el id (morado)';
});

// 2.5 Flexbox
const demoFlex = document.getElementById('demoFlex');
document.getElementById('flexJustify').addEventListener('change', e => demoFlex.style.justifyContent = e.target.value);
document.getElementById('flexDir').addEventListener('change', e => demoFlex.style.flexDirection = e.target.value);

// 2.6 Media queries: mostrar ancho y breakpoint actual
function actualizarAncho() {
  const w = window.innerWidth;
  let bp = 'xs (menos de 576px)';
  if (w >= 1400) bp = 'xxl (1400px o más)';
  else if (w >= 1200) bp = 'xl (1200px o más)';
  else if (w >= 992) bp = 'lg (992px o más)';
  else if (w >= 768) bp = 'md (768px o más)';
  else if (w >= 576) bp = 'sm (576px o más)';
  document.getElementById('mqAncho').textContent = 'Ancho: ' + w + 'px';
  document.getElementById('mqEstado').textContent = 'Breakpoint activo: ' + bp;
}
window.addEventListener('resize', actualizarAncho);
actualizarAncho();

// 2.9 z-index
[['zA', 'cajaA', 'zAv'], ['zB', 'cajaB', 'zBv'], ['zC', 'cajaC', 'zCv']].forEach(([rango, caja, etiqueta]) => {
  document.getElementById(rango).addEventListener('input', e => {
    document.getElementById(caja).style.zIndex = e.target.value;
    document.getElementById(etiqueta).textContent = e.target.value;
  });
});
