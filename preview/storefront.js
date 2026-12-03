(() => {
  const catalog = document.getElementById('preview-catalog');
  if (!catalog) return;

  const { products, sizes } = JSON.parse(catalog.textContent);
  const productsById = new Map(products.map((product) => [product.id, product]));
  const storageKey = 'ns-preview-cart';
  const maxQuantity = 10;
  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const badge = document.querySelector('[data-cart-count]');
  const form = document.querySelector('[data-preview-product]');
  const items = document.querySelector('[data-cart-items]');

  function isQuantity(quantity) {
    return Number.isInteger(quantity) && quantity >= 1 && quantity <= maxQuantity;
  }

  function readCart() {
    try {
      const cart = JSON.parse(localStorage.getItem(storageKey));
      if (!Array.isArray(cart)) return [];
      return cart.filter((item) => item && productsById.has(item.id) && sizes.includes(item.size) && isQuantity(item.quantity));
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(cart));
      return true;
    } catch {
      return false;
    }
  }

  function updateBadge(cart) {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.hidden = count === 0;
    badge.textContent = count;
    badge.closest('a').setAttribute('aria-label', count ? `Cart, ${count} ${count === 1 ? 'item' : 'items'}` : 'Cart');
  }

  if (form) {
    form.hidden = false;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const product = productsById.get(form.dataset.previewProduct);
      const data = new FormData(form);
      const size = data.get('size');
      const quantity = Number(data.get('quantity'));
      if (!product || !sizes.includes(size) || !isQuantity(quantity)) return;

      const cart = readCart();
      const existing = cart.find((item) => item.id === product.id && item.size === size);
      const error = form.querySelector('[data-product-error]');
      if (existing) {
        if (existing.quantity + quantity > maxQuantity) {
          error.textContent = `The demo cart allows ${maxQuantity} per size. Choose a lower quantity or update your cart.`;
          error.hidden = false;
          return;
        }
        existing.quantity += quantity;
      } else {
        cart.push({ id: product.id, size, quantity });
      }

      if (saveCart(cart)) {
        window.location.assign('cart.html');
      } else {
        error.textContent = 'Allow browser storage to save items to your demo cart.';
        error.hidden = false;
      }
    });
  }

  if (items) {
    const empty = document.querySelector('[data-cart-empty]');
    const filled = document.querySelector('[data-cart-filled]');
    const total = document.querySelector('[data-cart-total]');
    const status = document.querySelector('[data-cart-status]');

    function updateTotal(cart) {
      const subtotal = cart.reduce((sum, item) => sum + productsById.get(item.id).price * item.quantity, 0);
      total.textContent = currency.format(subtotal);
      updateBadge(cart);
    }

    function showStorageError() {
      status.classList.remove('visually-hidden');
      status.textContent = 'Allow browser storage to keep changes to your demo cart.';
    }

    function renderCart(cart) {
      empty.hidden = cart.length > 0;
      filled.hidden = cart.length === 0;
      items.replaceChildren();
      for (const item of cart) {
        const product = productsById.get(item.id);
        const row = document.createElement('li');
        row.className = 'ns-preview-cart__item';
        const photo = document.createElement('img');
        photo.src = product.image;
        photo.alt = '';
        photo.width = product.width;
        photo.height = product.height;
        const details = document.createElement('div');
        const name = document.createElement('a');
        name.href = `${product.id}.html`;
        name.textContent = product.name;
        const variant = document.createElement('p');
        variant.textContent = `${product.color} · ${item.size}`;
        const controls = document.createElement('div');
        controls.className = 'ns-preview-cart__controls';
        const quantity = document.createElement('select');
        quantity.setAttribute('aria-label', `Quantity for ${product.name}, size ${item.size}`);
        for (let value = 1; value <= maxQuantity; value += 1) {
          quantity.add(new Option(value, value, false, value === item.quantity));
        }
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = 'Remove';
        remove.setAttribute('aria-label', `Remove ${product.name}, size ${item.size}`);
        const price = document.createElement('span');
        price.textContent = currency.format(product.price * item.quantity);

        quantity.addEventListener('change', () => {
          const previous = item.quantity;
          item.quantity = Number(quantity.value);
          if (!saveCart(cart)) {
            item.quantity = previous;
            quantity.value = previous;
            showStorageError();
            return;
          }
          price.textContent = currency.format(product.price * item.quantity);
          updateTotal(cart);
          status.textContent = `Quantity updated to ${item.quantity}. Subtotal ${total.textContent}.`;
        });
        remove.addEventListener('click', () => {
          const remaining = cart.filter((entry) => entry !== item);
          if (!saveCart(remaining)) {
            showStorageError();
            return;
          }
          const index = cart.indexOf(item);
          renderCart(remaining);
          const next = items.children[Math.min(index, remaining.length - 1)];
          (next?.querySelector('button') || document.querySelector('.ns-preview-cart > a')).focus();
          status.textContent = `${product.name} removed from cart.`;
        });

        controls.append(quantity, remove);
        details.append(name, variant, controls);
        row.append(photo, details, price);
        items.append(row);
      }
      updateTotal(cart);
    }

    function refreshCart() {
      renderCart(readCart());
    }
    refreshCart();
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) refreshCart();
    });
    window.addEventListener('storage', (event) => {
      if (event.key === storageKey || event.key === null) refreshCart();
    });
  } else {
    updateBadge(readCart());
    window.addEventListener('pageshow', () => updateBadge(readCart()));
    window.addEventListener('storage', () => updateBadge(readCart()));
  }
})();
