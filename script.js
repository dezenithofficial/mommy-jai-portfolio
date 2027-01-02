(() => {
  const menu = document.querySelector('.menu-toggle');
  const mobile = document.getElementById('mobile-nav');
  if (menu && mobile) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') === 'true';
      menu.setAttribute('aria-expanded', String(!open));
      menu.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      mobile.hidden = open;
    });
    mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobile.hidden = true;
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
    }));
  }
  document.getElementById('year').textContent = String(new Date().getFullYear());
  // Editorial poster loading: a short opacity settle for genuine published
  // covers. Never hide images behind JS; failed loads retain normal fallback.
  const editorialPosters = document.querySelectorAll(
    '.campaign-item-featured .campaign-thumb, ' +
    '#portfolio-unified-gallery .portfolio-story-thumb, ' +
    '#portfolio-unified-gallery .campaign-thumb, ' +
    '#portfolio-unified-gallery .gogi-photo-img'
  );
  editorialPosters.forEach(image => {
    if (image.complete && image.naturalWidth > 0) return;
    image.classList.add('poster-pending');
    const settle = () => image.classList.remove('poster-pending');
    image.addEventListener('load', settle, {once:true});
    image.addEventListener('error', settle, {once:true});
    // Some previously loaded images may complete between the first check and
    // listener registration; do not leave them artificially subdued.
    if (image.complete) settle();
  });

  const form = document.getElementById('inquiry-form');
  const status = document.getElementById('form-status');
  const submitButton = form?.querySelector('.submit-button');
  const originalButtonMarkup = submitButton?.innerHTML;
  const fallbackLink = document.getElementById('inquiry-email-fallback');
  // Set the form's data-formspree-endpoint to its verified Formspree URL.
  const endpoint = (form?.dataset.formspreeEndpoint || '').trim();
  const endpointReady = /^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(endpoint);
  const setStatus = (message, state) => {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = state;
  };
  const makeEmailDraft = () => {
    if (!form) return '';
    const fields = new FormData(form);
    const brand = String(fields.get('brand') || '').trim();
    const subject = 'Collaboration inquiry — ' + (brand || 'Website visitor');
    const body = [
      'Hi Mommy Jai,',
      '',
      "I'd love to explore a collaboration.",
      '',
      'Contact name: ' + String(fields.get('contact_name') || '').trim(),
      'Brand / business: ' + brand,
      'Contact email: ' + String(fields.get('email') || '').trim(),
      'Collaboration type: ' + String(fields.get('type') || '').trim(),
      '',
      'Campaign details:',
      String(fields.get('message') || '').trim(),
      '',
      'Thank you!'
    ].join('\n');
    const url = 'mailto:mommyjaiferrer@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    if (fallbackLink) {
      fallbackLink.href = url;
      fallbackLink.hidden = false;
    }
    return url;
  };
  form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity() || submitButton?.disabled) return;
    const fields = new FormData(form);
    if (String(fields.get('_gotcha') || '').trim()) return;
    if (fallbackLink) fallbackLink.hidden = true;
    if (!endpointReady) {
      const emailLink = makeEmailDraft();
      setStatus('An email draft has been prepared with your details. Please press Send in your email app; the inquiry has not been submitted yet.', 'sending');
      if (emailLink) window.location.href = emailLink;
      return;
    }
    submitButton.disabled = true;
    submitButton.setAttribute('aria-busy', 'true');
    submitButton.textContent = 'Sending inquiry…';
    setStatus('Sending your inquiry securely…', 'sending');
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      let response;
      try {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: fields,
          signal: controller.signal
        });
      } finally {
        clearTimeout(timer);
      }
      if (!response.ok) {
        let details = '';
        try {
          const data = await response.json();
          details = Array.isArray(data?.errors)
            ? data.errors.map(item => String(item.message || '')).filter(Boolean).slice(0, 2).join(' ')
            : '';
        } catch (_) { /* Use the generic error message if the provider returned no JSON. */ }
        throw new Error(details || 'Your inquiry was not accepted by the form service.');
      }
      form.reset();
      setStatus('Thank you! Your inquiry was submitted successfully. Mommy Jai will review your details and reply by email.', 'success');
    } catch (error) {
      makeEmailDraft();
      const providerError = error instanceof Error && !/abort|network|failed to fetch/i.test(error.message)
        ? error.message + ' '
        : '';
      setStatus(providerError + 'Online delivery could not be confirmed. Your details are still here. Use the email option below to send them instead.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
      submitButton.innerHTML = originalButtonMarkup;
    }
  });

  // Attribution is added only to a visitor-submitted inquiry.
  // No cookies, cross-site identifiers, or background event requests.
  const campaignTag = value => String(value || '')
    .trim().replace(/[^a-zA-Z0-9 ._-]/g,'').slice(0,80);
  const campaignParams = new URLSearchParams(window.location.search);
  let referringPlatform = 'direct / untagged';
  try {
    const hostname = new URL(document.referrer).hostname.toLowerCase();
    if (/(^|\.)tiktok\.com$/.test(hostname)) referringPlatform = 'tiktok';
    else if (/(^|\.)instagram\.com$/.test(hostname)) referringPlatform = 'instagram';
    else if (/(^|\.)facebook\.com$/.test(hostname) || /(^|\.)fb\.com$/.test(hostname)) referringPlatform = 'facebook';
    else if (/(^|\.)google\./.test(hostname)) referringPlatform = 'google';
    else if (hostname && hostname !== window.location.hostname) referringPlatform = 'other website';
  } catch (_) { /* Direct visits have no referring URL. */ }
  const sourceField = document.getElementById('portfolio-source');
  const mediumField = document.getElementById('portfolio-medium');
  const campaignField = document.getElementById('portfolio-campaign');
  if (sourceField) sourceField.value = campaignTag(campaignParams.get('utm_source')) || referringPlatform;
  if (mediumField) mediumField.value = campaignTag(campaignParams.get('utm_medium')) || 'unspecified';
  if (campaignField) campaignField.value = campaignTag(campaignParams.get('utm_campaign')) || 'not tagged';

  // V4.8 — Refined Soft Cinematic Editorial motion.
  // Content remains visible without JS, in unsupported browsers, and for reduced motion.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bar = document.querySelector('.scroll-progress span');
  const header = document.querySelector('.site-header');
  const track = () => {
    const distance = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.width = (distance > 0 ? Math.min(100,scrollY / distance * 100) : 0) + '%';
    header?.classList.toggle('is-scrolled', scrollY > 10);
  };
  track();
  addEventListener('scroll', track, {passive:true});
  addEventListener('resize', track);

  const motionSupported = !reduced && 'IntersectionObserver' in window &&
    typeof CSS !== 'undefined' && CSS.supports('translate', '0 1px');
  if (motionSupported) {
    // Hero has a separate one-time entrance; never hide or reanimate it on scroll.
    document.body.classList.add('motion-ready');
    const selector = [
      '.section-heading > *',
      '.spotlight-eyebrow',
      '.campaign-gallery-heading > *',
      '.campaign-item',
      '.creator-value-intro',
      '.creator-value-points > div',
      '.service-card',
      '.creative-focus',
      '.other-collabs',
      '.about-art',
      '.about-copy > *',
      '.brand-section .brand-content > .kicker',
      '.brand-section .brand-content > h2',
      '.brand-section .brand-introduction',
      '.portfolio-story-item',
      '.brand-section .brand-legal',
      '.contact-heading > *',
      '.inquiry-form'
    ].join(', ');
    const items = [...document.querySelectorAll(selector)];
    items.forEach((el, i) => {
      el.classList.add('reveal-item');
      el.style.setProperty('--mj-reveal-delay', (i % 3) * 45 + 'ms');
    });
    document.body.classList.add('js-motion');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 44px 0px' });
    // Schedule observation after the initial hidden state has painted.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      items.forEach(el => observer.observe(el));
    }));
  }


  // V4.9.1 — One gallery, one category filter and progressive disclosure.
  // All projects remain present and usable when JavaScript is unavailable.
  const portfolioControls = document.getElementById('portfolio-category-controls');
  const portfolioGallery = document.getElementById('portfolio-unified-gallery');
  const portfolioResult = document.getElementById('portfolio-result-status');
  const portfolioButtons = [...document.querySelectorAll('[data-portfolio-filter]')];
  const portfolioCards = [...document.querySelectorAll('#portfolio-unified-gallery > [data-portfolio-category]')];
  const portfolioTrackHeadings = portfolioGallery ? [...portfolioGallery.querySelectorAll('[data-portfolio-track-heading]')] : [];
  const portfolioMoreActions = document.getElementById('portfolio-more-actions');
  const portfolioMoreButton = document.getElementById('portfolio-show-more');
  const portfolioCategories = ['all','food-experiences','baby-kids','health-personal-care','home-living'];
  const portfolioBatchSize = 6;
  // Display the full curated twelve-project selection at every viewport size.
  // Keep progressive disclosure available for future portfolio growth.
  const initialAllVisible = () => 12;
  if (portfolioControls && portfolioGallery && portfolioResult && portfolioMoreActions && portfolioMoreButton &&
      portfolioButtons.length === portfolioCategories.length && portfolioCards.length > 0 &&
      portfolioTrackHeadings.length === 2 &&
      portfolioCards.every(card => portfolioCategories.includes(card.dataset.portfolioCategory) &&
        ['experiences','products'].includes(card.dataset.portfolioTrack))) {
    const allCount = portfolioButtons.find(button => button.dataset.portfolioFilter === 'all')?.querySelector('span');
    if (allCount) allCount.textContent = String(portfolioCards.length);
    let activeCategory = 'all';
    let visibleLimit = initialAllVisible();
    let userExpandedGallery = false;
    const matchingCards = () => portfolioCards.filter(card =>
      activeCategory === 'all' || card.dataset.portfolioCategory === activeCategory);
    const renderPortfolio = () => {
      const matching = matchingCards();
      const shown = Math.min(matching.length, visibleLimit);
      const visibleSet = new Set(matching.slice(0,shown));
      for (const card of portfolioCards) card.hidden = !visibleSet.has(card);
      // Hide empty portfolio sections when the chosen category has no matches.
      for (const heading of portfolioTrackHeadings) {
        heading.hidden = !matching.slice(0, shown).some(card =>
          card.dataset.portfolioTrack === heading.dataset.portfolioTrackHeading);
      }
      for (const button of portfolioButtons) {
        const active = button.dataset.portfolioFilter === activeCategory;
        button.classList.toggle('is-active',active);
        button.setAttribute('aria-pressed',String(active));
      }
      const label = portfolioButtons.find(button => button.dataset.portfolioFilter === activeCategory)
        ?.childNodes[0]?.textContent?.trim() || 'projects';
      portfolioResult.textContent = activeCategory === 'all'
        ? 'Showing ' + shown + ' of ' + matching.length + ' projects.'
        : 'Showing ' + shown + ' of ' + matching.length + ' ' +
          (matching.length === 1 ? 'project' : 'projects') + ' in ' + label + '.';
      const remaining = matching.length - shown;
      portfolioMoreActions.hidden = remaining <= 0;
      if (remaining > 0) portfolioMoreButton.firstChild.textContent =
        'Show ' + Math.min(remaining,portfolioBatchSize) + ' more ' +
        (Math.min(remaining,portfolioBatchSize) === 1 ? 'project ' : 'projects ');
    };
    portfolioButtons.forEach(button => button.addEventListener('click', () => {
      const cat = button.dataset.portfolioFilter;
      if (!portfolioCategories.includes(cat)) return;
      // If filters are pinned halfway through a long gallery, changing
      // categories should reveal the new results from their first card.
      const wasBrowsingResults = portfolioGallery.getBoundingClientRect().top <
        portfolioControls.getBoundingClientRect().bottom - 6;
      activeCategory = cat;
      userExpandedGallery = false;
      visibleLimit = activeCategory === 'all' ? initialAllVisible() : portfolioBatchSize;
      renderPortfolio();
      if (wasBrowsingResults) {
        requestAnimationFrame(() => {
          const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height || 0;
          const stickyHeight = portfolioControls.getBoundingClientRect().height;
          const target = portfolioGallery.getBoundingClientRect().top + window.scrollY -
            headerHeight - stickyHeight - 12;
          window.scrollTo({top:Math.max(0,target),behavior:'instant'});
        });
      }
    }));
    portfolioMoreButton.addEventListener('click', () => {
      const before = Math.min(matchingCards().length,visibleLimit);
      userExpandedGallery = true;
      visibleLimit += portfolioBatchSize;
      renderPortfolio();
      const firstNew = matchingCards()[before];
      // Keep keyboard traversal in reading order after the control inserts new items.
      if (firstNew) firstNew.querySelector('a')?.focus({preventScroll:false});
    });
    // Resizing an unexpanded All Categories view updates the tailored opening;
    // never collapse content the visitor deliberately revealed.
    window.addEventListener('resize', () => {
      if (activeCategory !== 'all' || userExpandedGallery) return;
      const newLimit = initialAllVisible();
      if (visibleLimit !== newLimit) {
        visibleLimit = newLimit;
        renderPortfolio();
      }
    }, {passive:true});
    portfolioControls.hidden = false;
    renderPortfolio();
  }

  // V4.8 compact mobile inquiry action: shown only while useful, hidden for
  // the contact section, keyboard use, open navigation, or any modal viewer.
  const dock = document.getElementById('mobile-cta');
  const heroActions = document.querySelector('.hero-actions');
  const contact = document.getElementById('contact');
  const portfolioWorkSection = document.getElementById('work');
  const mobileViewport = window.matchMedia('(max-width: 767px)');
  let formFocused = false;
  const updateDock = () => {
    if (!dock || !heroActions || !contact) return;
    const heroBelowHeader = heroActions.getBoundingClientRect().bottom < 80;
    const contactNotYetReached = contact.getBoundingClientRect().top > window.innerHeight * 0.78;
    // Do not let the floating inquiry action obscure image, title or project CTAs.
    const workBounds = portfolioWorkSection?.getBoundingClientRect();
    const browsingPortfolio = !!workBounds &&
      workBounds.top < window.innerHeight * 0.9 && workBounds.bottom > 80;
    const menuOpen = menu?.getAttribute('aria-expanded') === 'true';
    const dialogOpen = !!document.querySelector('dialog[open]');
    const vv = window.visualViewport;
    const keyboardOpen = !!vv && vv.height < window.innerHeight * 0.72;
    const show = mobileViewport.matches && heroBelowHeader &&
      contactNotYetReached && !browsingPortfolio && !document.querySelector('.services-section, .about-section, .social-discovery')?.matches(':focus-within') && ![...document.querySelectorAll('.services-section, .about-section, .social-discovery')].some(section => { const r=section.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }) && !formFocused && !keyboardOpen && !menuOpen && !dialogOpen;
    dock.classList.toggle('is-visible', show);
    dock.setAttribute('aria-hidden', String(!show));
    dock.inert = !show;
  };
  document.addEventListener('focusin', e => {
    if (e.target.matches('input, textarea, select')) { formFocused = true; updateDock(); }
  });
  document.addEventListener('focusout', e => {
    if (e.target.matches('input, textarea, select')) {
      formFocused = false;
      requestAnimationFrame(updateDock);
    }
  });
  dock?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    dock.classList.remove('is-visible');
    dock.setAttribute('aria-hidden','true');
    dock.inert=true;
  }));
  menu?.addEventListener('click', updateDock);
  window.addEventListener('scroll', updateDock, {passive:true});
  window.addEventListener('resize', updateDock);
  window.visualViewport?.addEventListener('resize', updateDock);
  mobileViewport.addEventListener?.('change', updateDock);
  // Modal dialogs toggle the dock even if they are opened by keyboard or script.
  if (typeof MutationObserver !== 'undefined') {
    const dialogObserver = new MutationObserver(updateDock);
    document.querySelectorAll('dialog').forEach(dialog =>
      dialogObserver.observe(dialog, { attributes:true, attributeFilter:['open'] }));
  }
  requestAnimationFrame(updateDock);

  // Preserve the authentic poster behind the official embed. Cross-origin
  // playback readiness cannot be inferred from iframe load alone.
  const setViewerPoster = (frame, card) => {
    const poster = frame.parentElement.querySelector('.viewer-poster');
    const source = card?.querySelector('.campaign-thumb, .portfolio-story-thumb, .gogi-photo-img, .work-art img');
    if (!poster) return;
    const url = source?.currentSrc || source?.src;
    poster.hidden = !url;
    if (url) poster.src = url;
    else poster.removeAttribute('src');
  };
  // In-page featured campaign viewer (V1.4). Loads official embeds only after click.
  const viewer = document.getElementById('campaign-viewer');
  const projects = [...document.querySelectorAll('.campaign-item[data-embed-kind]')];
  if (viewer && typeof viewer.showModal === 'function' && projects.length) {
    const frame = document.getElementById('viewer-frame');
    const title = document.getElementById('viewer-title');
    const caption = document.getElementById('viewer-caption');
    const category = document.getElementById('viewer-category');
    const facts = document.getElementById('viewer-facts');
    const original = document.getElementById('viewer-original');
    const companion = document.getElementById('viewer-companion');
    const fallback = document.getElementById('viewer-fallback');
    const close = document.getElementById('viewer-close');
    const previous = document.getElementById('viewer-prev');
    const next = document.getElementById('viewer-next');
    const count = document.getElementById('viewer-count');
    let active = -1;
    let origin = null;

    const getEmbed = project => {
      const kind = project.dataset.embedKind;
      const ref = project.dataset.embedRef || '';
      if (kind === 'tiktok' && /^[0-9]{15,22}$/.test(ref)) {
        return 'https://www.tiktok.com/player/v1/' + ref + '?controls=1&autoplay=0&description=0&music_info=0&rel=0';
      }
      if ((kind === 'facebook-video' || kind === 'facebook-post') && ref.startsWith('https://www.facebook.com/')) {
        const route = kind === 'facebook-video' ? 'video.php' : 'post.php';
        const url = new URL('https://www.facebook.com/plugins/' + route);
        url.searchParams.set('href', ref);
        url.searchParams.set('width', '500');
        url.searchParams.set('show_text', kind === 'facebook-post' ? 'true' : 'false');
        return url.toString();
      }
      return '';
    };

    const visibleProjects = () => projects.filter(project => !project.hidden);
    const display = index => {
      const shown = visibleProjects();
      if (index < 0 || index >= shown.length) return;
      active = index;
      const project = shown[index];
      const link = project.querySelector('.work-card');
      const cardTitle = project.querySelector('.card-info h3')?.textContent?.trim() || 'Campaign';
      title.textContent = cardTitle;
      caption.textContent = project.querySelector('.card-info p')?.textContent?.trim() || '';
      category.textContent = project.querySelector('.card-type')?.textContent?.trim() || 'Creator work';
      original.href = link.href;
      fallback.href = link.href;
      // Project-specific companion media stays accessible without duplicating
      // the project-opening link inside Campaign details. Reset on every change.
      const companionPost = project.dataset.companionPost || '';
      const trustedCompanion = /^https:\/\/www\.facebook\.com\/share\/p\/[a-zA-Z0-9]+\/$/.test(companionPost);
      if (companion) {
        companion.hidden = !trustedCompanion;
        if (trustedCompanion) companion.href = companionPost;
        else companion.removeAttribute('href');
      }
      count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(shown.length).padStart(2, '0');
      previous.disabled = index === 0;
      next.disabled = index === shown.length - 1;
      facts.replaceChildren();
      project.querySelectorAll('.campaign-facts > div').forEach(node => facts.appendChild(node.cloneNode(true)));
      setViewerPoster(frame, project);
      frame.src = 'about:blank'; // Stop sound from the previous campaign.
      frame.title = 'Embedded ' + cardTitle + ' on ' + (project.dataset.embedKind === 'tiktok' ? 'TikTok' : 'Facebook');
      const src = getEmbed(project);
      if (src) frame.src = src;
    };

    projects.forEach((project,index) => {
      [project.querySelector('.work-card'),project.querySelector('.portfolio-project-open')].forEach(link => {
        link?.addEventListener('click', event => {
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          origin = link;
          display(visibleProjects().indexOf(project));
          if (!viewer.open) viewer.showModal();
          document.body.classList.add('viewer-open');
          close.focus({preventScroll:true});
        });
      });
    });
    close.addEventListener('click', () => viewer.close());
    previous.addEventListener('click', () => display(active - 1));
    next.addEventListener('click', () => display(active + 1));
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
    viewer.addEventListener('close', () => {
      frame.src = 'about:blank';
      document.body.classList.remove('viewer-open');
      origin?.focus({preventScroll:true});
      origin = null;
      active = -1;
    });

    // v5.3.2: the initialized project viewer exposes the same campaign facts.
    // Hide redundant disclosures only when that viewer is available; otherwise
    // keep native details and original-post links accessible without JavaScript.
    projects.forEach(project => {
      if (project.closest('#portfolio-unified-gallery') &&
          project.querySelector('.portfolio-project-open') &&
          project.querySelector('.campaign-facts')) {
        const disclosure = project.querySelector(':scope > .campaign-details');
        if (disclosure) disclosure.hidden = true;
      }
    });
  }

  // V4.9.3 — Brand Stories reuse the exact Featured Campaigns modal shell.
  // Existing Facebook and TikTok sources and category-specific paging remain intact.
  const brandDrawer = document.getElementById('brand-story-drawer');
  const brandStories = [...document.querySelectorAll('.portfolio-story-item a[data-video-id], .portfolio-story-item a[data-embed-kind][data-embed-ref]')];
  if (brandDrawer && typeof brandDrawer.showModal === 'function' && brandStories.length) {
    const brandFrame = document.getElementById('brand-drawer-frame');
    const brandTitle = document.getElementById('brand-drawer-title');
    const brandKicker = document.getElementById('brand-drawer-kicker');
    const brandCaption = document.getElementById('brand-drawer-caption');
    const brandOriginal = document.getElementById('brand-drawer-original');
    const brandFallback = document.getElementById('brand-drawer-fallback');
    const brandClose = document.getElementById('brand-drawer-close');
    const brandPrev = document.getElementById('brand-drawer-prev');
    const brandNext = document.getElementById('brand-drawer-next');
    const brandCount = document.getElementById('brand-drawer-count');
    const brandContent = document.getElementById('brand-drawer-content');
    const brandFacts = document.getElementById('brand-drawer-facts');
    const brandDescription = brandDrawer.querySelector('.viewer-description');
    const brandMedia = brandDrawer.querySelector('.viewer-media');
    let brandIndex = -1;
    let brandTrigger = null;

    const getBrandEmbed = link => {
      const id = link.dataset.videoId || '';
      if (/^[0-9]{15,22}$/.test(id)) {
        return 'https://www.tiktok.com/player/v1/' + id
          + '?controls=1&autoplay=0&description=0&music_info=0&rel=0';
      }
      const kind = link.dataset.embedKind || '';
      const ref = link.dataset.embedRef || '';
      if ((kind === 'facebook-video' || kind === 'facebook-post') && ref.startsWith('https://www.facebook.com/')) {
        const route = kind === 'facebook-video' ? 'video.php' : 'post.php';
        const url = new URL('https://www.facebook.com/plugins/' + route);
        url.searchParams.set('href', ref);
        url.searchParams.set('width', '500');
        url.searchParams.set('show_text', kind === 'facebook-post' ? 'true' : 'false');
        return url.toString();
      }
      return '';
    };

    const visibleBrandStories = () => brandStories.filter(link => !link.closest('.portfolio-story-item')?.hidden);
    const showBrandStory = index => {
      const shown = visibleBrandStories();
      if (index < 0 || index >= shown.length) return;
      const link = shown[index];
      const src = getBrandEmbed(link);
      if (!src) return;
      brandIndex = index;
      const name = link.querySelector('.portfolio-story-name')?.textContent?.trim() || 'Brand story';
      const platform = link.dataset.videoId ? 'TikTok' : 'Facebook';
      brandTitle.textContent = name;
      const card = link.closest('.portfolio-story-item');
      const categoryLabel = card?.querySelector('.card-type')?.textContent?.trim() || 'Published creator work';
      const projectSummary = card?.querySelector('.portfolio-story-info p')?.textContent?.trim() || '';
      const format = link.dataset.videoId ? 'TikTok video'
        : link.dataset.embedKind === 'facebook-post' ? 'Facebook photo post' : 'Facebook Reel';
      const arrangement = link.dataset.storyType || '';
      brandKicker.textContent = arrangement || categoryLabel;
      brandCaption.textContent = link.dataset.storyCaption || projectSummary ||
        'Published creator work on ' + platform + '.';
      brandFacts.replaceChildren();
      const addFact = (label, value) => {
        const item = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = label;
        description.textContent = value;
        item.append(term, description);
        brandFacts.appendChild(item);
      };
      addFact('Content category', categoryLabel);
      addFact('Content', projectSummary || format);
      addFact('Creator role', 'Creator-published ' + format);
      if (/GIFTED PR/i.test(arrangement)) addFact('Collaboration type', 'Gifted PR');
      else if (/PRODUCT EXCHANGE/i.test(arrangement)) addFact('Collaboration type', 'Product exchange');
      else if (/HOSTED EXPERIENCE/i.test(arrangement)) addFact('Collaboration type', 'Hosted experience');
      else if (/PAID SPONSORSHIP|PAID CAMPAIGN/i.test(arrangement)) addFact('Collaboration type', 'Paid campaign');
      // Preserve all authored disclosure facts when consolidating details in the viewer.
      // Retain existing derived facts, avoiding duplicate labels when values match.
      card?.querySelectorAll('.campaign-facts > div').forEach(node => {
        const label = node.querySelector('dt')?.textContent?.trim();
        const value = node.querySelector('dd')?.textContent?.trim();
        const duplicate = [...brandFacts.children].some(fact =>
          fact.querySelector('dt')?.textContent?.trim() === label &&
          fact.querySelector('dd')?.textContent?.trim() === value);
        if (!duplicate) brandFacts.appendChild(node.cloneNode(true));
      });
      brandOriginal.href = link.href;
      brandFallback.href = link.href;
      brandCount.textContent = String(index + 1).padStart(2,'0') + ' / ' + String(shown.length).padStart(2,'0');
      brandPrev.disabled = index === 0;
      brandNext.disabled = index === shown.length - 1;
      setViewerPoster(brandFrame, card);
      brandFrame.src = 'about:blank';
      brandFrame.title = 'Embedded ' + name + ' on ' + platform;
      brandFrame.src = src;
      if (!brandDrawer.open) brandDrawer.showModal();
      document.body.classList.add('viewer-open');
      brandContent.scrollTop = 0;
      if (brandDescription) brandDescription.scrollTop = 0;
      if (brandMedia) brandMedia.scrollTop = 0;
    };

    const resetBrandDrawer = () => {
      // A delayed close event must never clear a newly reopened viewer.
      if (brandDrawer.open) return;
      brandFrame.src = 'about:blank';
      document.body.classList.remove('viewer-open');
      brandTrigger?.focus({preventScroll:true});
      brandTrigger = null;
      brandIndex = -1;
    };
    const closeBrandDrawer = () => {
      // Unlock scrolling immediately; native close performs the remaining cleanup.
      if (brandDrawer.open) brandDrawer.close();
      document.body.classList.remove('viewer-open');
    };
    brandStories.forEach(link => {
      // Both the artwork and the footer open the same verified source.
      // Store the actual clicked element so closing restores correct focus.
      const footer = link.closest('.portfolio-story-item')?.querySelector('.portfolio-project-open');
      [link, footer].forEach(trigger => {
        trigger?.addEventListener('click',event => {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          if (!getBrandEmbed(link)) return;
          event.preventDefault();
          brandTrigger = trigger;
          showBrandStory(visibleBrandStories().indexOf(link));
          brandClose.focus({preventScroll:true});
        });
      });
    });
    brandClose.addEventListener('click',closeBrandDrawer);
    // Navigate from the currently displayed source URL, not a stale index
    // from a previously closed dialog or a prior filter selection.
    const currentBrandIndex = () => visibleBrandStories().findIndex(link => link.href === brandOriginal.href);
    brandPrev.addEventListener('click',() => showBrandStory(currentBrandIndex() - 1));
    brandNext.addEventListener('click',() => {
      const current = currentBrandIndex();
      if (current >= 0) showBrandStory(current + 1);
    });
    brandDrawer.addEventListener('click',event => {
      if (event.target === brandDrawer) closeBrandDrawer();
    });
    brandDrawer.addEventListener('cancel',() => {
      brandFrame.src = 'about:blank';
      document.body.classList.remove('viewer-open');
    });
    brandDrawer.addEventListener('close',resetBrandDrawer);
    // The second viewer supports older published-story cards. Keep their native
    // disclosure fallback if this viewer or its embed is not available.
    brandStories.forEach(link => {
      const card = link.closest('#portfolio-unified-gallery > .portfolio-story-item');
      if (card && getBrandEmbed(link) && card.querySelector('.portfolio-project-open') &&
          card.querySelector('.campaign-facts')) {
        const disclosure = card.querySelector(':scope > .campaign-details');
        if (disclosure) disclosure.hidden = true;
      }
    });
  }

  // Native contact anchors remain usable without JavaScript. Select only an existing
  // inquiry option; leave all other user-entered fields and general CTAs unchanged.
  document.querySelectorAll("#services a[data-inquiry-type]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const type = document.getElementById("inquiry-type");
      const value = link.dataset.inquiryType;
      if (type && [...type.options].some(option => option.value === value)) {
        type.value = value;
        type.dispatchEvent(new Event("change", {bubbles:true}));
      }
    });
  });

})();
