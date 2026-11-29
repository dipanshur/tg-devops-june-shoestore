(() => {
  'use strict';

  // Illustrative catalog. Prices are whole Indian rupees; sizes use UK sizing.
  const products = [
    { id: 'motion-one', name: 'Motion One', category: 'running', color: 'Chalk / Sunset', swatch: '#ee7546', price: 4799, image: 'motion-white', alternate: 'street-neutral', isNew: true, badge: 'NEW ARRIVAL', description: 'A fresh perspective on a sporty classic. Chalk-white tones meet a bright sunset accent for a pair that brings a little energy to your everyday rotation.', details: 'Sport-inspired profile · White and orange palette · Lace-up silhouette' },
    { id: 'court-classic', name: 'Court Classic', category: 'court', color: 'Cloud white', swatch: '#e9e9e4', price: 3999, image: 'court-white', isNew: false, badge: 'THE CLASSICS', description: 'Clean lines. Endless possibilities. An all-white court silhouette that feels just as at home with relaxed denim as it does with a sharper look.', details: 'Classic court profile · Tonal white palette · Everyday styling' },
    { id: 'weekender', name: 'The Weekender', category: 'everyday', color: 'Burgundy / Canvas', swatch: '#78334a', price: 2999, image: 'weekend-white', isNew: true, badge: 'NEW ARRIVAL', description: 'Your out-of-office state of mind, in shoe form. A rich burgundy upper and a crisp white stripe bring an easygoing feel to whatever is on the agenda.', details: 'Low-top silhouette · Burgundy and white palette · Casual styling' },
    { id: 'daily-form', name: 'Daily Form', category: 'everyday', color: 'Warm ochre', swatch: '#b57937', price: 4499, image: 'everyday-tan', isNew: false, badge: '', description: 'A warm take on an everyday favorite. Earthy ochre tones and a familiar silhouette make this the pair you will want by the front door.', details: 'Warm neutral palette · Contrast sole · Classic lace-up shape' },
    { id: 'sprint-knit', name: 'Sprint Knit', category: 'running', color: 'Track red / White', swatch: '#ce2436', price: 3499, image: 'sprint-red', isNew: true, badge: 'NEW ARRIVAL', description: 'For days that call for a little more color. A bold red, sport-inspired silhouette that brings movement and personality to your wardrobe.', details: 'Textured knit appearance · Bold red palette · Sport-inspired styling' },
    { id: 'after-hours', name: 'After Hours', category: 'court', color: 'Black / Chalk', swatch: '#333535', price: 4299, image: 'retro-mix', isNew: false, badge: 'THE CLASSICS', description: 'An understated staple with a little edge. A dark court silhouette with a clean white accent, ready for whatever comes after your nine-to-five.', details: 'Dark tonal upper · Contrast white accent · Court-inspired profile' }
  ];
  const sizes = [5, 6, 7, 8, 9, 10, 11];
  const categoryNames = { running: 'Running collection', everyday: 'Everyday collection', court: 'Court collection' };
  const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  const findProduct = id => products.find(product => product.id === id);
  const imagePath = name => `assets/images/${name}.jpg`;
  const storageKey = `sole-bag-v1:${new URL('.', window.location.href).pathname}`;
  const page = document.body.dataset.page;
  const plusIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  let memoryCart = [];
  let storageAvailable = true;
  let toastTimer;

  function normalizeCart(value) {
    if (!Array.isArray(value)) return [];
    const rows = new Map();
    value.slice(0, 500).forEach(item => {
      if (!item || !findProduct(item.id) || !sizes.includes(item.size) || !Number.isInteger(item.quantity) || item.quantity < 1) return;
      const key = `${item.id}:${item.size}`;
      const previous = rows.get(key);
      rows.set(key, { id: item.id, size: item.size, quantity: Math.min(10, item.quantity + (previous ? previous.quantity : 0)) });
    });
    return Array.from(rows.values());
  }

  function readCart() {
    try {
      const raw = localStorage.getItem(storageKey);
      try { memoryCart = normalizeCart(raw ? JSON.parse(raw) : []); }
      catch { memoryCart = []; }
    } catch { storageAvailable = false; }
    return memoryCart.map(item => ({ ...item }));
  }

  function saveCart(cart) {
    memoryCart = normalizeCart(cart);
    try { localStorage.setItem(storageKey, JSON.stringify(memoryCart)); }
    catch { storageAvailable = false; }
    updateCartCount(memoryCart);
  }

  function updateCartCount(cart = readCart()) {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach(element => { element.textContent = count; });
    document.querySelector('.bag-link').setAttribute('aria-label', `Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
  }

  function notify(message) {
    const toast = document.getElementById('toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add('visible');
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 4500);
  }

  function productCard(product) {
    return `<article class="product-card">
      <a class="product-picture" href="product.jsp?id=${product.id}" aria-label="Explore ${product.name}">
        <img src="${imagePath(product.image)}" alt="${product.name} in ${product.color}" width="600" height="700" loading="lazy">
        ${product.badge ? `<span class="product-badge ${product.isNew ? 'new' : ''}">${product.badge}</span>` : ''}
        <span class="product-explore" aria-hidden="true">${plusIcon}</span>
      </a>
      <div class="product-meta"><p class="product-category">${categoryNames[product.category]}</p>
        <div class="product-title-row"><h3><a href="product.jsp?id=${product.id}">${product.name}</a></h3><span class="product-price">${money(product.price)}</span></div>
        <p class="product-color">${product.color}</p><span class="color-swatch" style="background:${product.swatch}" aria-hidden="true"></span>
      </div></article>`;
  }

  function initNavigation() {
    const toggle = document.querySelector('.menu-toggle');
    const navigation = document.getElementById('main-nav');
    const close = () => {
      navigation.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      navigation.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); }
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.site-header')) close();
    });
  }

  function initShop() {
    const parameters = new URLSearchParams(window.location.search);
    let category = ['running', 'everyday', 'court'].includes(parameters.get('category')) ? parameters.get('category') : 'all';
    let newOnly = parameters.get('edit') === 'new';
    const search = document.getElementById('product-search');
    const sort = document.getElementById('product-sort');
    search.value = parameters.get('q') || '';
    if (['featured', 'price-low', 'price-high', 'name'].includes(parameters.get('sort'))) sort.value = parameters.get('sort');

    function render() {
      const query = search.value.trim().toLowerCase();
      let filtered = products.filter(product => (category === 'all' || product.category === category) && (!newOnly || product.isNew) && `${product.name} ${product.color} ${product.category}`.toLowerCase().includes(query));
      if (sort.value === 'price-low') filtered.sort((a, b) => a.price - b.price);
      if (sort.value === 'price-high') filtered.sort((a, b) => b.price - a.price);
      if (sort.value === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
      document.getElementById('shop-products').innerHTML = filtered.map(productCard).join('');
      document.getElementById('result-count').textContent = `${filtered.length} ${filtered.length === 1 ? 'pair' : 'pairs'} to make your own`;
      document.getElementById('no-results').hidden = filtered.length > 0;
      document.getElementById('collection-title').textContent = newOnly ? 'Fresh in the rotation.' : 'The collection.';
      document.title = `${newOnly ? 'New arrivals' : 'Find your pair'} | SOLE Shoe Store`;
      document.querySelectorAll('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
      document.querySelectorAll('#main-nav a[href^="shop.jsp"]').forEach(link => {
        const active = newOnly ? link.getAttribute('href').includes('edit=new') : link.getAttribute('href') === 'shop.jsp';
        if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
      });
      const next = new URLSearchParams();
      if (category !== 'all') next.set('category', category);
      if (newOnly) next.set('edit', 'new');
      if (query) next.set('q', search.value.trim());
      if (sort.value !== 'featured') next.set('sort', sort.value);
      history.replaceState(null, '', `${location.pathname}${next.size ? `?${next}` : ''}`);
    }
    document.querySelectorAll('[data-category]').forEach(button => button.addEventListener('click', () => { category = button.dataset.category; render(); }));
    search.addEventListener('input', render);
    sort.addEventListener('change', render);
    document.getElementById('reset-filters').addEventListener('click', () => {
      category = 'all'; newOnly = false; search.value = ''; sort.value = 'featured'; render(); search.focus();
    });
    render();
  }

  function initProduct() {
    const product = findProduct(new URLSearchParams(location.search).get('id'));
    const detail = document.getElementById('product-detail');
    if (!product) {
      detail.innerHTML = '<div class="empty-state"><span class="empty-symbol" aria-hidden="true">✳</span><h1>Pair not found.</h1><p>Let’s find you something from the collection instead.</p><a class="button" href="shop.jsp">Explore all shoes</a></div>';
      document.getElementById('related-section').hidden = true;
      document.getElementById('product-breadcrumb').textContent = 'Not found';
      return;
    }
    document.title = `${product.name} | SOLE Shoe Store`;
    document.getElementById('product-breadcrumb').textContent = product.name;
    detail.innerHTML = `<div class="product-detail-layout">
      <div class="product-gallery"><img id="main-product-image" src="${imagePath(product.image)}" alt="${product.name} in ${product.color}" width="900" height="1000" fetchpriority="high">
      ${product.alternate ? `<div class="product-thumbnails" role="group" aria-label="Product views"><button type="button" data-image="${product.image}" aria-label="Front view" aria-pressed="true"><img src="${imagePath(product.image)}" alt="" width="75" height="75"></button><button type="button" data-image="${product.alternate}" aria-label="Side view" aria-pressed="false"><img src="${imagePath(product.alternate)}" alt="" width="75" height="75"></button></div>` : ''}</div>
      <section class="product-info" aria-labelledby="product-title"><p class="eyebrow">${categoryNames[product.category]} ${product.isNew ? '· NEW ARRIVAL' : ''}</p><h1 id="product-title">${product.name}</h1><p class="detail-price">${money(product.price)} <span>Inclusive of taxes</span></p><p class="detail-description">${product.description}</p>
      <p class="detail-color"><span class="color-swatch" style="background:${product.swatch}" aria-hidden="true"></span><strong>Color:</strong> ${product.color}</p>
      <form id="add-to-bag" novalidate><fieldset class="size-fieldset" aria-describedby="size-error"><legend>Select your size (UK) <a class="size-guide-link" href="contact.jsp#size-guide">Size guide</a></legend><div class="size-options">${sizes.map(size => `<label><input type="radio" name="size" value="${size}" required aria-label="UK ${size}"><span>${size}</span></label>`).join('')}</div></fieldset>
      <div class="product-add-row"><div class="quantity-control" role="group" aria-label="Quantity"><button type="button" id="quantity-minus" aria-label="Decrease quantity" disabled>−</button><output id="product-quantity" aria-live="polite">1</output><button type="button" id="quantity-plus" aria-label="Increase quantity">+</button></div><button class="button" type="submit">Add to bag</button></div><p id="size-error" class="form-error" role="alert"></p></form>
      <div class="product-policies"><span>Free shipping over ₹5,000</span><span>14-day easy returns</span></div>
      <details open><summary>The details</summary><p>${product.details}.</p></details><details><summary>Finding your fit</summary><p>Choose your usual UK size as a starting point. Check our <a class="text-link" href="contact.jsp#size-guide">size guide</a> for approximate measurements.</p></details><details><summary>Delivery &amp; returns</summary><p>Standard shipping is ₹199, or free for orders of ₹5,000 or more. Our sample return window is 14 days. This is a demo store; no physical orders are fulfilled.</p></details>
      </section></div>`;
    document.getElementById('related-products').innerHTML = products.filter(item => item.id !== product.id).slice(0, 3).map(productCard).join('');

    let quantity = 1;
    const minus = document.getElementById('quantity-minus');
    const plus = document.getElementById('quantity-plus');
    const changeQuantity = amount => {
      quantity = Math.min(10, Math.max(1, quantity + amount));
      document.getElementById('product-quantity').textContent = quantity;
      minus.disabled = quantity === 1; plus.disabled = quantity === 10;
    };
    minus.addEventListener('click', () => changeQuantity(-1));
    plus.addEventListener('click', () => changeQuantity(1));
    const error = document.getElementById('size-error');
    document.querySelectorAll('input[name="size"]').forEach(input => input.addEventListener('change', () => { error.textContent = ''; }));
    document.getElementById('add-to-bag').addEventListener('submit', event => {
      event.preventDefault();
      const selected = document.querySelector('input[name="size"]:checked');
      if (!selected) {
        error.textContent = 'Choose your UK size to add this pair to your bag.';
        document.querySelector('input[name="size"]').focus();
        return;
      }
      const size = Number(selected.value);
      const cart = readCart();
      const existing = cart.find(item => item.id === product.id && item.size === size);
      if (existing && existing.quantity + quantity > 10) {
        error.textContent = 'You can add up to 10 pairs of each size. Adjust the quantity in your bag.';
        return;
      }
      if (existing) existing.quantity += quantity; else cart.push({ id: product.id, size, quantity });
      saveCart(cart);
      error.textContent = '';
      notify(storageAvailable ? `${product.name} · UK ${size} added to your bag.` : 'Added for this page only. Browser storage is unavailable; your bag cannot persist.');
    });
    document.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => {
      document.getElementById('main-product-image').src = imagePath(button.dataset.image);
      document.querySelectorAll('[data-image]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    }));
  }

  function cartTotals(cart) {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
    const shipping = subtotal === 0 || subtotal >= 5000 ? 0 : 199;
    return { count, subtotal, shipping, total: subtotal + shipping };
  }

  function renderCart() {
    const cart = readCart();
    const content = document.getElementById('cart-content');
    if (!cart.length) {
      content.innerHTML = '<div class="empty-state"><span class="empty-symbol" aria-hidden="true">✳</span><h2>A little room for something good.</h2><p>Your bag is empty. Let’s find your next favorite pair.</p><a class="button" href="shop.jsp">Explore the collection</a></div>';
      return;
    }
    const totals = cartTotals(cart);
    content.innerHTML = `<div class="cart-layout"><section aria-label="Items in your bag"><div class="cart-list-header"><span>YOUR PICKS (${totals.count})</span><span>MADE FOR GREAT DAYS</span></div>${cart.map(item => {
      const product = findProduct(item.id);
      return `<article class="cart-item"><a href="product.jsp?id=${product.id}"><img src="${imagePath(product.image)}" alt="${product.name} in ${product.color}" width="120" height="140"></a><div><h2><a href="product.jsp?id=${product.id}">${product.name}</a></h2><p>${product.color}</p><p>UK ${item.size} · ${money(product.price)} per pair</p><div class="cart-item-controls"><div class="quantity-control" role="group" aria-label="Quantity for ${product.name}, UK ${item.size}"><button type="button" data-action="decrease" data-id="${product.id}" data-size="${item.size}" aria-label="Decrease ${product.name} quantity" ${item.quantity === 1 ? 'disabled' : ''}>−</button><output aria-live="polite">${item.quantity}</output><button type="button" data-action="increase" data-id="${product.id}" data-size="${item.size}" aria-label="Increase ${product.name} quantity" ${item.quantity === 10 ? 'disabled' : ''}>+</button></div><button class="remove-item" type="button" data-action="remove" data-id="${product.id}" data-size="${item.size}" aria-label="Remove ${product.name}, UK ${item.size}">Remove</button></div></div><strong class="cart-line-price">${money(product.price * item.quantity)}</strong></article>`;
    }).join('')}<a class="text-link cart-continue" href="shop.jsp">Keep exploring</a></section>
    <aside class="order-summary" aria-label="Order summary"><h2>The good part.</h2><div class="summary-line"><span>Subtotal (${totals.count} ${totals.count === 1 ? 'item' : 'items'})</span><strong>${money(totals.subtotal)}</strong></div><div class="summary-line"><span>Shipping</span><strong>${totals.shipping ? money(totals.shipping) : 'On us'}</strong></div><div class="summary-line"><span>Taxes</span><span>Included</span></div><p class="shipping-note">${totals.shipping ? `You’re ${money(5000 - totals.subtotal)} away from free shipping.` : 'A little extra good: your shipping is free.'}</p><div class="summary-line summary-total"><span>Total</span><strong>${money(totals.total)}</strong></div><button class="button button-full" id="checkout-button" type="button">Try demo checkout</button><p class="fine-print">A practice run for your next great pair. No real payments or orders.</p></aside></div>`;
    document.getElementById('checkout-button').addEventListener('click', () => {
      updateCheckoutSummary();
      document.getElementById('checkout-dialog').showModal();
    });
  }

  function updateCheckoutSummary() {
    const totals = cartTotals(readCart());
    document.getElementById('checkout-summary').innerHTML = `<div class="summary-line"><span>${totals.count} ${totals.count === 1 ? 'pair' : 'pairs'} in your bag</span><strong>${money(totals.subtotal)}</strong></div><div class="summary-line"><span>Shipping</span><strong>${totals.shipping ? money(totals.shipping) : 'Free'}</strong></div><div class="summary-line summary-total"><span>Demo total</span><strong>${money(totals.total)}</strong></div>`;
  }

  function initCart() {
    renderCart();
    document.getElementById('cart-content').addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      let cart = readCart();
      const size = Number(button.dataset.size);
      const index = cart.findIndex(item => item.id === button.dataset.id && item.size === size);
      if (index < 0) { renderCart(); return; }
      const productName = findProduct(cart[index].id).name;
      if (button.dataset.action === 'remove') cart.splice(index, 1);
      else cart[index].quantity = Math.max(1, Math.min(10, cart[index].quantity + (button.dataset.action === 'increase' ? 1 : -1)));
      saveCart(cart);
      const focusSelector = `[data-action="${button.dataset.action}"][data-id="${button.dataset.id}"][data-size="${size}"]`;
      renderCart();
      const focusTarget = document.querySelector(focusSelector);
      if (focusTarget && !focusTarget.disabled) focusTarget.focus();
      else if (focusTarget) focusTarget.parentElement.querySelector('button:not(:disabled)')?.focus();
      else document.querySelector('#cart-content .remove-item, #cart-content .button')?.focus();
      notify(button.dataset.action === 'remove' ? `${productName} removed from your bag.` : 'Bag quantity updated.');
    });
    const dialog = document.getElementById('checkout-dialog');
    document.querySelector('[data-close-dialog]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      }
    });
    document.getElementById('confirm-demo').addEventListener('click', () => {
      if (!readCart().length) { dialog.close(); renderCart(); return; }
      saveCart([]);
      dialog.close();
      document.getElementById('cart-content').innerHTML = '<section class="order-success" aria-labelledby="order-success-title"><span class="empty-symbol" aria-hidden="true">✳</span><p class="eyebrow">THAT’S A GOOD PRACTICE RUN</p><h2 id="order-success-title" tabindex="-1">Demo complete. Great choices.</h2><p>Your bag has been cleared. No payment was collected<br>and no real order was placed.</p><a class="button" href="shop.jsp">Keep discovering</a></section>';
      document.getElementById('order-success-title').focus();
    });
  }

  function initContact() {
    document.getElementById('contact-form').addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const values = new FormData(form);
      const name = values.get('name').trim();
      const message = values.get('message').trim();
      const nameInput = form.elements.namedItem('name');
      const messageInput = form.elements.namedItem('message');
      nameInput.setCustomValidity(name ? '' : 'Please enter your name.');
      messageInput.setCustomValidity(message.length >= 10 ? '' : 'Please write a message of at least 10 characters.');
      if (!form.reportValidity()) return;
      const result = document.getElementById('contact-result');
      result.textContent = `Enquiry preview — not sent\n\nFrom: ${name} (${values.get('email')})\nTopic: ${values.get('topic')}\n\n${message}\n\nThis demo has not sent or saved your personal details.`;
      result.hidden = false;
      result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
    });
    document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(input => input.addEventListener('input', () => input.setCustomValidity('')));
  }

  initNavigation();
  updateCartCount();
  if (page === 'home') document.getElementById('featured-products').innerHTML = products.slice(0, 4).map(productCard).join('');
  if (page === 'shop') initShop();
  if (page === 'product') initProduct();
  if (page === 'cart') initCart();
  if (page === 'contact') initContact();

  window.addEventListener('storage', event => {
    if (event.key !== storageKey && event.key !== null) return;
    updateCartCount();
    if (page === 'cart') {
      renderCart();
      const dialog = document.getElementById('checkout-dialog');
      if (dialog.open && !readCart().length) dialog.close();
      else if (dialog.open) updateCheckoutSummary();
    }
  });
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    updateCartCount();
    if (page === 'cart') renderCart();
  });
})();
