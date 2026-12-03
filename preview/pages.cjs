const products = [
  {
    id: 'race-singlet', name: 'Race Singlet', color: 'Charcoal', price: 68,
    image: 'media/drop-catalog-singlet.webp', width: 605, height: 900,
    description: 'A race-day singlet with an open shoulder cut and a close fit through the body.',
  },
  {
    id: 'performance-tee', name: 'Performance Tee', color: 'Off White', price: 54,
    image: 'media/drop-catalog-tee.webp', width: 860, height: 845,
    description: 'A short-sleeve training tee with a straight cut and room to move.',
  },
  {
    id: 'running-shorts', name: 'Running Shorts', color: 'Black', price: 72,
    image: 'media/drop-catalog-shorts.webp', width: 640, height: 530,
    description: 'A lightweight running short with a drawcord waist for workouts and long runs.',
  },
  {
    id: 'club-hoodie', name: 'Club Hoodie', color: 'Heather Gray', price: 92,
    image: 'media/drop-catalog-hoodie.webp', width: 741, height: 900,
    description: 'A relaxed pullover with a front pouch pocket for warmups and the walk home.',
  },
];
const sizes = ['XS', 'S', 'M', 'L', 'XL'];
const events = [
  {
    type: 'Group run', schedule: 'Saturdays at 8:00 AM', name: 'Saturday Long Run',
    location: 'Riverside Trailhead', distance: '8–12 mi',
    description: 'An out-and-back with a regroup at the halfway point.',
  },
  {
    type: 'Track night', schedule: 'Wednesdays at 6:30 PM', name: 'Under the Lights',
    location: 'Eastside Track', distance: '60 min',
    description: 'Warm up together, then choose a pace group for intervals.',
  },
  {
    type: 'Race meetup', schedule: 'Sunday at 7:00 AM', name: 'Race Morning Shakeout',
    location: 'Start Village', distance: '3 mi',
    description: 'A short shakeout before the start corrals open.',
  },
];

const credit = `<p class="ns-demo-photo-credit"><a href="https://commons.wikimedia.org/wiki/File:Running-shorts-black.png">Shorts photo by Clemens Pfeiffer</a> · <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a> · Retouched</p>`;

function image(product, loading) {
  return `<img src="${product.image}" width="${product.width}" height="${product.height}" alt="${product.color} ${product.name.toLowerCase()}" loading="${loading}" decoding="async">`;
}

function cards(loading) {
  return `
    <div class="ns-product-grid">
      ${products.map((product) => `
        <article class="ns-product">
          <a class="ns-product__link" href="${product.id}.html">
            <div class="ns-product__media ns-preview-apparel" data-garment="${product.id}">${image(product, loading)}</div>
            <div class="ns-product__info"><h3>${product.name}</h3><span>$${product.price}</span></div>
            <p class="ns-product__status">${product.color}</p>
          </a>
        </article>`).join('')}
    </div>
    ${credit}`;
}

function eventList() {
  return `
    <ul class="ns-events" role="list">
      ${events.map((event) => `
        <li class="ns-event">
          <div class="ns-event__when"><span class="ns-kicker">${event.type}</span><span>${event.schedule}</span></div>
          <div class="ns-event__details"><h3>${event.name}</h3><p>${event.description}</p></div>
          <div class="ns-preview-location"><strong>${event.location}</strong><span>${event.distance}</span></div>
        </li>`).join('')}
    </ul>`;
}

const pages = {
  shop: {
    title: 'Shop',
    description: 'Explore Drop 001, the New Standard Track Club apparel concept.',
    content: `
      <section class="ns-wrap ns-preview-section ns-drop" aria-labelledby="shop-title">
        <div class="ns-section-head">
          <div>
            <p class="ns-kicker ns-kicker--line">The first collection</p>
            <h1 class="ns-display ns-preview-title" id="shop-title">Drop 001.</h1>
            <p class="ns-intro">Technical layers for training days and race mornings.</p>
          </div>
          <p class="ns-demo-drop-note">Concept apparel · Sample pricing</p>
        </div>
        ${cards('eager')}
      </section>`,
  },
  about: {
    title: 'About',
    description: 'Get to know New Standard Track Club through its training stories and race films.',
    content: `
      <section class="ns-preview-about ns-dark" aria-labelledby="about-title">
        <div class="ns-wrap ns-preview-about__copy">
          <p class="ns-kicker ns-kicker--line">About the club</p>
          <h1 class="ns-display ns-preview-title" id="about-title">Chasing something greater.</h1>
          <p class="ns-intro">New Standard Track Club brings you inside the work that goes into getting faster, from sessions on the track to cross-country race days.</p>
        </div>
        <div class="ns-preview-about__photo">
          <img src="media/new-standard-track-photo.jpg" width="2560" height="1440" alt="Three New Standard runners standing together at the track" fetchpriority="high">
        </div>
      </section>
      <section class="ns-wrap ns-preview-section ns-preview-editorial" aria-labelledby="journal-title">
        <h2 class="ns-display" id="journal-title">The club on film.</h2>
        <div>
          <p>See how the runners train, race, and spend their time together between meets.</p>
          <a class="ns-text-link" href="index.html#field-notes">Watch Field Notes</a>
        </div>
      </section>`,
  },
  community: {
    title: 'Community',
    description: 'Explore group runs, track nights, and race meetups in the New Standard community concept.',
    content: `
      <section class="ns-wrap ns-preview-section" aria-labelledby="community-title">
        <div class="ns-preview-community">
          <div>
            <p class="ns-kicker ns-kicker--line">Community</p>
            <h1 class="ns-display ns-preview-title" id="community-title">Run with us.</h1>
            <p class="ns-intro">Meet for an easy long run, get some reps in under the lights, or shake out together before a race.</p>
            <a class="ns-button" href="events.html">See the sample schedule</a>
          </div>
          <div class="ns-preview-community__photo">
            <img src="media/new-standard-race-photo.jpg" width="1280" height="720" alt="New Standard runners racing in a cross-country pack" fetchpriority="high">
          </div>
        </div>
        <div class="ns-preview-formats">
          <article><h2 class="ns-display">Group runs</h2><p>Share the long miles, with a regroup along the route.</p></article>
          <article><h2 class="ns-display">Track nights</h2><p>Warm up together and find a pace group for intervals.</p></article>
          <article><h2 class="ns-display">Race meetups</h2><p>Find familiar faces for an easy shakeout before the start.</p></article>
        </div>
      </section>`,
  },
  events: {
    title: 'Events',
    description: 'A sample calendar of group runs, track nights, and race meetups.',
    content: `
      <div class="ns-preview-event-banner ns-dark">
        <div class="ns-wrap">
          <p class="ns-kicker ns-kicker--line">Club calendar</p>
          <h1 class="ns-display ns-preview-title" id="events-title">Events.</h1>
        </div>
      </div>
      <section class="ns-wrap ns-preview-agenda" aria-labelledby="schedule-title">
        <h2 class="ns-display" id="schedule-title">Sample schedule</h2>
        <p class="ns-intro">Example sessions for this concept. Times and meeting spots are illustrative.</p>
        ${eventList()}
      </section>`,
  },
  cart: {
    title: 'Cart',
    description: 'Review apparel selections for the New Standard storefront concept.',
    content: `
      <section class="ns-wrap ns-preview-section ns-preview-cart" aria-labelledby="cart-title">
        <h1 class="ns-display ns-preview-title" id="cart-title">Your cart.</h1>
        <p class="ns-intro">Demo cart. Purchases are unavailable in this preview.</p>
        <p class="ns-preview-cart__empty" data-cart-empty hidden>Your cart is empty.</p>
        <div class="ns-preview-cart__layout" data-cart-filled hidden>
          <ul class="ns-preview-cart__items" data-cart-items></ul>
          <div class="ns-preview-cart__summary">
            <h2>Subtotal</h2>
            <p data-cart-total></p>
          </div>
        </div>
        <p data-cart-status role="status" class="visually-hidden"></p>
        <noscript><p>Enable JavaScript to review your selections.</p></noscript>
        <a class="ns-text-link" href="shop.html">Continue shopping</a>
      </section>`,
  },
};

for (const product of products) {
  pages[product.id] = {
    title: product.name,
    description: product.description,
    navigation: 'shop',
    content: `
      <section class="ns-wrap ns-preview-section ns-preview-product" aria-labelledby="product-title">
        <nav class="ns-preview-breadcrumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a><span aria-hidden="true">/</span><span>Drop 001</span></nav>
        <div class="ns-preview-product__layout">
          <div>
            <div class="ns-preview-product__photo ns-preview-apparel" data-garment="${product.id}">${image(product, 'eager')}</div>
            ${product.id === 'running-shorts' ? credit : ''}
          </div>
          <div class="ns-preview-product__details">
            <p class="ns-kicker">Concept apparel</p>
            <h1 class="ns-display ns-preview-title" id="product-title">${product.name}</h1>
            <p class="ns-preview-product__price">$${product.price}</p>
            <p class="ns-intro">${product.description}</p>
            <p class="ns-preview-product__color">Color <strong>${product.color}</strong></p>
            <form data-preview-product="${product.id}" hidden>
              <fieldset class="ns-preview-sizes">
                <legend>Size</legend>
                <div>${sizes.map((size, i) => `<label><input type="radio" name="size" value="${size}"${i === 0 ? ' required' : ''}><span>${size}</span></label>`).join('')}</div>
              </fieldset>
              <div class="ns-preview-product__actions">
                <label for="product-quantity">Qty</label>
                <select id="product-quantity" name="quantity">${Array.from({ length: 10 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select>
                <button class="ns-button" type="submit">Add to demo cart</button>
              </div>
              <p data-product-error role="alert" hidden></p>
            </form>
            <noscript><p>Enable JavaScript to try the demo cart.</p></noscript>
          </div>
        </div>
      </section>`,
  };
}

function renderPages(home) {
  const start = home.indexOf('>', home.indexOf('<main id="MainContent"')) + 1;
  const end = home.indexOf('</main>', start);
  if (start === 0 || end === -1 || !home.includes('<!-- PREVIEW_CATALOG -->')) {
    throw new Error('The preview layout must include its main element and catalog slot.');
  }
  const catalog = JSON.stringify({ products, sizes });
  const layout = home.replace('<!-- PREVIEW_CATALOG_DATA -->', () =>
    `<script id="preview-catalog" type="application/json">${catalog.replaceAll('<', '\\u003c')}</script>`);
  const output = new Map([['index.html', layout
    .replace('<!-- PREVIEW_CATALOG -->', () => cards('lazy'))
    .replace('<!-- PREVIEW_EVENTS -->', () => eventList())]]);
  for (const [slug, page] of Object.entries(pages)) {
    const html = (layout.slice(0, start) + page.content + layout.slice(end))
      .replace(/<title>.*?<\/title>/, () => `<title>${page.title} | New Standard Track Club</title>`)
      .replace(/<meta name="description" content="[^"]*">/, () => `<meta name="description" content="${page.description}">`)
      .replace('data-preview-page="home"', `data-preview-page="${slug}"`)
      .replaceAll(`data-ns-nav="${page.navigation || slug}"`, (attribute) => `${attribute} aria-current="page"`);
    output.set(`${slug}.html`, html);
  }
  return output;
}

module.exports = { renderPages };
