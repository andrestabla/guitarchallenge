// Páginas legales: si hay una versión publicada desde el panel de administración, reemplaza el texto original de la página.
const tipo = document.body.dataset.doc;
const art = document.querySelector('.legal-cuerpo');
if (tipo && art) {
  fetch(`/api/sitio?r=doc&t=${encodeURIComponent(tipo)}`, { headers: { accept: 'application/json' } })
    .then(r => (r.ok ? r.json() : null))
    .then(d => {
      const doc = d?.documento;
      if (!doc?.html) return;
      const h1 = art.querySelector('h1');
      const fecha = document.createElement('p');
      fecha.className = 'legal-fecha';
      fecha.textContent = `Vigente desde el ${new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(doc.vigente))}`;
      const cuerpo = document.createElement('div');
      cuerpo.innerHTML = doc.html;           // HTML generado y escapado en el servidor a partir del formato del panel
      art.replaceChildren(h1, fecha, ...cuerpo.childNodes);
    })
    .catch(() => {});
}

// Correo de contacto: el que está en la identidad del sitio (panel → Identidad)
fetch('/api/sitio?r=identidad', { headers: { accept: 'application/json' } })
  .then(r => (r.ok ? r.json() : null))
  .then(d => {
    const c = d?.contacto;
    if (!c || !/^[^\s@<>"]+@[^\s@<>"]+$/.test(c)) return;
    document.querySelectorAll('.dato-contacto').forEach(s => {
      const a = document.createElement('a'); a.href = `mailto:${c}`; a.textContent = c;
      s.replaceChildren('al correo ', a);
    });
  })
  .catch(() => {});
