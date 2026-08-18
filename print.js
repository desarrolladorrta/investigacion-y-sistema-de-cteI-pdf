(() => {
  const documentRoot = document.querySelector('#print-document');

  documentRoot.innerHTML = window.RED_PAGES.map((page, index) => `
    <section class="print-page ${page.className || ''}">
      <header class="print-header">
        <img src="assets/logo-cecar.png" alt="CECAR, Corporación Universitaria del Caribe">
        <span>${String(index + 1).padStart(2, '0')} / ${window.RED_PAGES.length}</span>
      </header>
      <div class="page-meta"><span>${page.section}</span><span>Página ${String(index + 1).padStart(2, '0')}</span></div>
      ${page.html}
      <footer>Investigación y Sistema de CTeI · Contexto colombiano e institucional</footer>
    </section>`).join('');

  documentRoot.querySelectorAll('.print-page').forEach((page) => {
    const dialogIds = [...new Set([...page.querySelectorAll('[data-dialog-id]')].map((element) => element.dataset.dialogId))]
      .filter((id) => id !== 'references');
    if (!dialogIds.length) return;

    const supplements = document.createElement('section');
    supplements.className = 'print-supplements';
    supplements.innerHTML = dialogIds.map((id) => {
      const dialog = window.RED_DIALOGS[id];
      return `<div class="print-supplement"><h3>${dialog.title}</h3>${dialog.content}</div>`;
    }).join('');
    page.querySelector('footer').before(supplements);
  });

  documentRoot.querySelectorAll('button').forEach((button) => {
    if (button.classList.contains('hotspot')) {
      const label = document.createElement('span');
      label.className = 'print-hotspot-label';
      label.textContent = `${button.dataset.number}. ${button.getAttribute('aria-label')}`;
      button.replaceWith(label);
    } else {
      button.remove();
    }
  });

  documentRoot.querySelectorAll('.print-supplements button, .print-supplements textarea, .print-supplements input').forEach((element) => element.remove());

  const finalPage = documentRoot.querySelector('.print-page:last-child');
  const references = document.createElement('section');
  references.className = 'print-references';
  references.innerHTML = `<h3>Referencias bibliográficas</h3>${window.RED_DIALOGS.references.content}`;
  finalPage.querySelector('footer').before(references);
})();
