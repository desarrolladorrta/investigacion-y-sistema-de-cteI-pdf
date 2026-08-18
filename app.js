(() => {
  const pages = window.RED_PAGES;
  const dialogs = window.RED_DIALOGS;
  const pageElement = document.querySelector('#document-page');
  const pageCounter = document.querySelector('#page-counter');
  const statusLabel = document.querySelector('#status-label');
  const progressBar = document.querySelector('#progress-bar');
  const selector = document.querySelector('#page-selector');
  const previousButton = document.querySelector('#previous-page');
  const nextButton = document.querySelector('#next-page');
  const nextLargeButton = document.querySelector('#next-page-large');
  const nextTitle = document.querySelector('#next-title');
  const contentDialog = document.querySelector('#content-dialog');
  const indexDialog = document.querySelector('#index-dialog');
  const toast = document.querySelector('#toast');
  let currentPage = getPageFromHash() ?? 0;
  let toastTimer;

  function getPageFromHash() {
    const match = location.hash.match(/pagina-(\d+)/);
    if (!match) return null;
    const page = Number(match[1]) - 1;
    return Math.min(Math.max(page, 0), pages.length - 1);
  }

  function pageNumber(index) {
    return String(index + 1).padStart(2, '0');
  }

  function buildNavigation(target) {
    target.innerHTML = pages.map((page, index) => `
      <button class="chapter-link" type="button" data-page="${index}" ${index === currentPage ? 'aria-current="page"' : ''}>
        <span class="chapter-number">${pageNumber(index)}</span>
        <span>${page.shortTitle}</span>
      </button>`).join('');
  }

  function buildSelector() {
    selector.innerHTML = pages.map((page, index) => `<option value="${index}">${pageNumber(index)} · ${page.shortTitle}</option>`).join('');
  }

  function renderPage({ updateHash = true, focus = false } = {}) {
    const page = pages[currentPage];
    pageElement.className = `document-page page-changing ${page.className || ''}`.trim();
    pageElement.innerHTML = `
      <div class="page-meta"><span>${page.section}</span><span>Página ${pageNumber(currentPage)}</span></div>
      ${page.html}`;
    pageCounter.textContent = `${pageNumber(currentPage)} / ${pages.length}`;
    statusLabel.textContent = page.shortTitle;
    progressBar.style.transform = `scaleX(${(currentPage + 1) / pages.length})`;
    selector.value = String(currentPage);
    previousButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === pages.length - 1;
    nextLargeButton.disabled = currentPage === pages.length - 1;
    nextTitle.textContent = currentPage < pages.length - 1 ? pages[currentPage + 1].shortTitle : 'Lectura completada';
    document.title = `${page.shortTitle} | CECAR`;

    document.querySelectorAll('.chapter-link').forEach((link) => {
      const isCurrent = Number(link.dataset.page) === currentPage;
      link.toggleAttribute('aria-current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
    });

    if (updateHash) history.replaceState(null, '', `#pagina-${currentPage + 1}`);
    if (focus) pageElement.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => pageElement.classList.remove('page-changing'), 550);
  }

  function goToPage(index, focus = true) {
    if (index < 0 || index >= pages.length || index === currentPage) return;
    currentPage = index;
    renderPage({ focus });
    if (indexDialog.open) indexDialog.close();
  }

  function openContentDialog(id) {
    const data = dialogs[id];
    if (!data) return;
    document.querySelector('#dialog-label').textContent = data.label;
    document.querySelector('#dialog-title').textContent = data.title;
    document.querySelector('#dialog-content').innerHTML = data.content;
    contentDialog.showModal();
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('is-visible');
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }

  buildNavigation(document.querySelector('#desktop-index'));
  buildNavigation(document.querySelector('#mobile-index'));
  buildSelector();
  renderPage({ updateHash: false });

  document.addEventListener('click', (event) => {
    const pageLink = event.target.closest('[data-page]');
    const dialogTrigger = event.target.closest('[data-dialog-id]');
    const closeButton = event.target.closest('.close-dialog');
    if (pageLink) goToPage(Number(pageLink.dataset.page));
    if (dialogTrigger) openContentDialog(dialogTrigger.dataset.dialogId);
    if (closeButton) closeButton.closest('dialog').close();
  });

  document.addEventListener('submit', (event) => {
    if (event.target.matches('[data-reflection-form]')) {
      event.preventDefault();
      contentDialog.close();
      showToast('Reflexión completada. Conserve estas ideas para su actividad académica.');
    }
    if (event.target.matches('[data-check-form]')) {
      event.preventDefault();
      contentDialog.close();
      showToast('Su lectura de contexto está lista para orientar el siguiente paso.');
    }
  });

  previousButton.addEventListener('click', () => goToPage(currentPage - 1));
  nextButton.addEventListener('click', () => goToPage(currentPage + 1));
  nextLargeButton.addEventListener('click', () => goToPage(currentPage + 1));
  selector.addEventListener('change', () => goToPage(Number(selector.value)));
  document.querySelector('#open-index').addEventListener('click', () => indexDialog.showModal());

  window.addEventListener('hashchange', () => {
    const page = getPageFromHash();
    if (page !== null && page !== currentPage) {
      currentPage = page;
      renderPage({ updateHash: false, focus: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (contentDialog.open || indexDialog.open || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowLeft') goToPage(currentPage - 1);
    if (event.key === 'ArrowRight') goToPage(currentPage + 1);
  });
})();
