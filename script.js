// Kaizen São Paulo: botón Antes/Depois y cambio de idioma

// Guarda el texto en portugués de cada elemento traducible
const textos = [...document.querySelectorAll('[data-es]')];
for (const el of textos) el.dataset.pt = el.textContent; // recorre todos los textos

// Cambia el idioma de toda la página
function idioma(lang) {
  for (const el of textos) el.textContent = el.dataset[lang]; // aplica cada traducción
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'es';
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang); // marca el botón activo
  try { localStorage.setItem('idioma', lang); } catch (e) { /* sin almacenamiento, no pasa nada */ }
}
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => idioma(b.dataset.lang)); // botones PT / ES

// Recupera el idioma elegido en la visita anterior
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch (e) { /* sin almacenamiento */ }
if (guardado === 'es') idioma('es'); // solo si había elegido español

// Muestra el dibujo y la foto de antes o de después en cada caso
for (const caso of document.querySelectorAll('.case')) { // recorre los casos
  for (const b of caso.querySelectorAll('[data-to]')) { // sus dos botones
    b.addEventListener('click', () => {
      caso.dataset.state = b.dataset.to;
      for (const o of caso.querySelectorAll('[data-to]')) o.setAttribute('aria-pressed', o === b); // marca el activo
    });
  }
}
