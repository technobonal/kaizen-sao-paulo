// Kaizen São Paulo: botón Antes/Depois y cambio de idioma

// Guarda el texto en portugués de cada elemento traducible
const textos = [...document.querySelectorAll('[data-es]')];
for (const el of textos) el.dataset.pt = el.textContent; // recorre todos los textos

// Cambia el idioma de toda la página
function idioma(lang) {
  for (const el of textos) el.textContent = el.dataset[lang]; // aplica cada traducción
  const wa = document.querySelector('.wa'); // el mensaje de WhatsApp también cambia
  wa.href = lang === 'pt' ? wa.dataset.hrefPt : wa.dataset.hrefEs;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'es';
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === lang); // marca el botón activo
  try { localStorage.setItem('idioma', lang); } catch (e) { /* sin almacenamiento, no pasa nada */ }
}
for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => idioma(b.dataset.lang)); // botones PT / ES

// Recupera el idioma elegido en la visita anterior
let guardado = null;
try { guardado = localStorage.getItem('idioma'); } catch (e) { /* sin almacenamiento */ }
if (guardado === 'es') idioma('es'); // solo si había elegido español

// Tiempo que se ve cada dibujo antes de cambiar solo, en milisegundos
const TIEMPO = { antes: 1500, depois: 2000 };
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches; // respeta a quien pidió menos movimiento

// Muestra "antes" o "depois" en un caso y marca su botón
function mostrar(caso, estado) {
  caso.dataset.state = estado;
  for (const b of caso.querySelectorAll('[data-to]')) b.setAttribute('aria-pressed', b.dataset.to === estado); // marca el activo
}

// Programa el próximo cambio automático de un caso
function programar(caso) {
  clearTimeout(caso.reloj);
  caso.reloj = setTimeout(() => {
    mostrar(caso, caso.dataset.state === 'antes' ? 'depois' : 'antes');
    programar(caso);
  }, TIEMPO[caso.dataset.state]);
}

// Solo se mueve el caso que está en pantalla; al salir, vuelve a "antes"
const vigia = new IntersectionObserver((entradas) => {
  for (const e of entradas) { // revisa cada caso que entró o salió
    const caso = e.target.closest('.case');
    if (caso.dataset.manual) continue; // la persona ya eligió, no se toca
    if (e.isIntersecting) programar(caso);
    else { clearTimeout(caso.reloj); mostrar(caso, 'antes'); }
  }
}, { threshold: 0.6 });

for (const caso of document.querySelectorAll('.case')) { // prepara los casos
  for (const b of caso.querySelectorAll('[data-to]')) { // sus dos botones
    b.addEventListener('click', () => {
      caso.dataset.manual = 'si'; // al tocar, el cambio automático se detiene
      clearTimeout(caso.reloj);
      mostrar(caso, b.dataset.to);
    });
  }
  if (!sinMovimiento) vigia.observe(caso.querySelector('.case-view')); // arranca el cambio automático
}
