// Luky's — lógica de carrito (compartida entre index.html y producto.html)
// Nota: el contador vive solo en memoria (variable JS), por lo que se reinicia
// al cambiar de página o recargar. Para persistirlo entre páginas necesitarás
// guardar el estado en tu backend o, si alojas el sitio fuera de Claude,
// en localStorage.

(function () {
  let cartCount = 0;
  const cartCountEl = document.getElementById('cart-count');

  function updateCartBadge() {
    if (cartCountEl) cartCountEl.textContent = cartCount;
  }

  function pulseCartIcon() {
    const icon = document.querySelector('.cart-icon');
    if (!icon) return;
    icon.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(1.15)' }, { transform: 'scale(1)' }],
      { duration: 260, easing: 'ease-out' }
    );
  }

  // ---------- Selector de cantidad (producto.html) ----------
  const qtyInput = document.getElementById('quantity');
  const decreaseBtn = document.getElementById('decrease');
  const increaseBtn = document.getElementById('increase');

  function getQuantity() {
    return qtyInput ? parseInt(qtyInput.value, 10) || 1 : 1;
  }

  if (decreaseBtn && qtyInput) {
    decreaseBtn.addEventListener('click', () => {
      const next = Math.max(1, getQuantity() - 1);
      qtyInput.value = next;
    });
  }

  if (increaseBtn && qtyInput) {
    increaseBtn.addEventListener('click', () => {
      const next = Math.min(10, getQuantity() + 1);
      qtyInput.value = next;
    });
  }

  // ---------- Agregar al carrito (producto.html) ----------
  const addToCartBtn = document.getElementById('add-to-cart');

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
      cartCount += getQuantity();
      updateCartBadge();
      pulseCartIcon();

      const originalText = addToCartBtn.textContent;
      addToCartBtn.textContent = 'AGREGADO ✓';
      addToCartBtn.classList.add('is-added');

      setTimeout(() => {
        addToCartBtn.textContent = originalText;
        addToCartBtn.classList.remove('is-added');
      }, 1400);
    });
  }

  // ---------- Agregar rápido desde el catálogo (index.html) ----------
  document.querySelectorAll('.btn-quick-add').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      cartCount += 1;
      updateCartBadge();
      pulseCartIcon();

      btn.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(0.85)' }, { transform: 'scale(1)' }],
        { duration: 200, easing: 'ease-out' }
      );
    });
  });

  updateCartBadge();
})();
