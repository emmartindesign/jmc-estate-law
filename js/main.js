/**
 * ==============================================================================
 * JMC ESTATE LAW — CLIENT-SIDE JAVASCRIPT (main.js)
 * ==============================================================================
 * Attorney: Jonathan Crowley (Chicagoland, IL — Solo Estate Planning Practice)
 * Vanilla JavaScript — zero frameworks or build tools required.
 *
 * TABLE OF CONTENTS:
 * 1. Safe HTML Escaping
 * 2. Fallback Article Data (ensures Article Reader works even offline / file://)
 * 3. Sticky Header Scroll Shadow
 * 4. Mobile Navigation Drawer (Accessible Toggle, Backdrop & Escape Handling)
 * 5. Dynamic Articles Loader & Accessible On-Page Article Reader Modal
 * 6. Low-Pressure Contact Form Validation & Confirmation
 * 7. Initialization
 * ==============================================================================
 */

'use strict';

/**
 * 1. SAFE HTML ESCAPING
 */
function escapeHTML(str) {
  if (typeof str !== 'string') {
    return '';
  }
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * 2. FALLBACK ARTICLES DATA
 * Mirrors data/articles.json so clicking any guide works seamlessly even when
 * previewing index.html directly via file:// where fetch() is blocked by CORS.
 */
const FALLBACK_ARTICLES = [
  {
    id: 'art-1',
    title: 'Why Single & Child-Free Adults Need an Estate Plan More Than They Think',
    category: 'Single & Child-Free',
    readTime: '4 min read',
    summary:
      "When you don't have a spouse or kids, it's easy to assume you can skip estate planning. Here's who state law puts in charge if you're ever incapacitated—and how to choose your own advocates instead.",
    body: [
      "One of the biggest myths in estate planning is that you only need legal documents once you get married, buy a house, or have kids. In reality, single and child-free adults often benefit from an estate plan even more—because there's no built-in partner automatically next in line to help.",
      "Think about what happens if you're in a car accident or sidelined by an unexpected medical issue. Without a Healthcare Power of Attorney and a Financial Power of Attorney, doctors and banks can't simply take instructions from your closest friend or roommate. Instead, Illinois default laws look to biological relatives—parents, siblings, or more distant family—or force loved ones to ask a court for guardianship.",
      "The same goes for everything you leave behind: your savings, your car, your sentimental items, and even your pets. Putting a simple will and powers of attorney in place ensures the exact people you trust most have the legal authority to show up for you."
    ],
    takeaway:
      "Key takeaway: Being single doesn't mean you don't need a plan—it means writing down your own choices is the only way to keep default state rules from choosing for you."
  },
  {
    id: 'art-2',
    title: 'Chosen Family & Queer Estate Planning: Making Sure Your People Have a Voice',
    category: 'LGBTQ+ & Chosen Family',
    readTime: '5 min read',
    summary:
      'Default laws still lean heavily on biology and marriage. Learn how healthcare directives, powers of attorney, and wills ensure your partner or chosen family—not estranged relatives—are legally empowered.',
    body: [
      'Even with marriage equality, state default laws were written around traditional biological and marital family trees. If you are unmarried, estranged from relatives, or simply closer to chosen family than to your family of origin, the law will not automatically recognize the people who actually know you best.',
      'Without written estate planning documents, an unmarried partner or lifelong best friend can be shut out of hospital room decisions, blocked from paying your rent or managing accounts during an emergency, and left with nothing under state intestacy rules—while estranged biological relatives inherit legal authority by default.',
      'With properly executed Illinois Healthcare Directives, Durable Powers of Attorney, HIPAA authorizations, and a Will (or Trust where appropriate), you take that guesswork off the table. You explicitly name who can speak for you, who receives your belongings, and who should not be in charge.'
    ],
    takeaway:
      'Key takeaway: Estate planning is one of the strongest, most affirming tools queer and unmarried people have to give chosen family real legal standing.'
  },
  {
    id: 'art-3',
    title: "Married Doesn't Always Mean Automatic: Common Myths About Spousal Inheritance",
    category: 'Marriage Myths',
    readTime: '4 min read',
    summary:
      'Many married couples assume a surviving spouse automatically inherits 100% of everything. In Illinois, dying without a will when you have children can split your estate in ways that surprise most families.',
    body: [
      'Most married couples are genuinely surprised to learn that marriage alone does not guarantee your spouse automatically inherits everything in your name.',
      'Under Illinois intestacy law (the default rules that apply when someone dies without a will), if you leave behind both a spouse and children or other descendants, your surviving spouse inherits half of your probate estate and your children inherit the other half. If your children are minors, that can trigger court supervision over money you assumed would simply go to your spouse to support the household.',
      "Even for couples without children, marriage doesn't automatically let your spouse manage every individual financial account, retirement plan, or medical decision smoothly during incapacity. A straightforward plan removes those surprises and keeps things simple when your partner needs it most."
    ],
    takeaway:
      "Key takeaway: Don't assume a marriage certificate acts as an estate plan—a clear will and powers of attorney make sure your spouse is actually protected the way you expect."
  },
  {
    id: 'art-4',
    title: "Parents: Why Naming Beneficiaries on Life Insurance Isn't Enough",
    category: 'For Parents',
    readTime: '5 min read',
    summary:
      "Listing your spouse or kids on a 401(k) or life insurance policy is a smart step, but it doesn't nominate legal guardians—and leaving money directly to minors creates unexpected court hurdles.",
    body: [
      'Checking the beneficiary box on your workplace life insurance or retirement account feels responsible—and it is a helpful piece of the puzzle. But on its own, it leaves two huge gaps for parents of minor children.',
      'First, beneficiary forms only move money; they cannot legally nominate who should raise your children if neither parent is able to. Without a will nominating guardians, a judge has to decide who steps in without knowing your clear wishes.',
      'Second, financial institutions will not hand a life insurance payout or retirement account directly to a minor child. If a minor is named directly as a beneficiary, a court typically has to appoint a custodian or guardian of the estate to oversee the funds—and once the child turns 18, they receive the entire balance outright with no guardrails. Coordinating your will, trust options, and beneficiary designations keeps everything working together smoothly.'
    ],
    takeaway:
      'Key takeaway: Beneficiary designations are just one piece—parents need guardian nominations and a thoughtful plan for how money is managed for young kids.'
  },
  {
    id: 'art-5',
    title: "You Don't Need to Be Wealthy to Need an Estate Plan",
    category: 'Everyday Planning',
    readTime: '4 min read',
    summary:
      "From medical emergencies and paying rent during a hospital stay to caring for pets and passing down meaningful items, here's why an estate plan matters even if you don't think you 'own enough.'",
    body: [
      "The word 'estate' makes people picture sprawling mansions and stock portfolios—which is why so many adults think, 'I don't own enough for this to be worth it.'",
      "In truth, your estate is simply everything you have and every decision tied to your life: your checking account, your car, your lease, your pets, your digital accounts, your family photos, and—most importantly—your own medical care and financial independence while you're alive.",
      "Estate planning is just as much about protecting you while you're living (through healthcare and financial powers of attorney) as it is about distributing belongings later. Putting clear instructions in writing is one of the kindest gifts you can give the people who care about you, no matter what your net worth looks like."
    ],
    takeaway:
      "Key takeaway: If you're over 18 and care about who makes decisions for you in an emergency, you have more than enough reason to have basic documents in place."
  },
  {
    id: 'art-6',
    title: "Putting Off Estate Planning? Here's How Simple Starting Actually Is",
    category: 'Getting Started',
    readTime: '3 min read',
    summary:
      "It's completely normal to procrastinate on wills and powers of attorney. Here's what you actually need to bring to a first conversation (spoiler: almost nothing) so you can finally check it off your list.",
    body: [
      "Almost everyone I talk to starts with the exact same confession: 'I've been meaning to do this for years.' You're not behind, and you're not doing anything wrong. Estate planning doesn't feel urgent until a scare happens to you or someone you love—and the thought of tracking down an intimidating lawyer makes it easy to push to next month.",
      "The good news is you don't need spreadsheets, binders, or legal vocabulary just to start. For our first conversation, all you really need is a general sense of who the important people in your life are and whatever questions are sitting in the back of your mind.",
      "I'll walk you through your options step by step, answer every question in plain English, and handle the legal drafting so you can finally cross this off your mental to-do list and get back to living your life."
    ],
    takeaway:
      "Key takeaway: You don't have to have everything figured out before reaching out—starting a casual conversation is the hardest part, and I'm here to make it easy."
  }
];

let activeArticles = [...FALLBACK_ARTICLES];

/**
 * 3. HERO BACKGROUND CROSSFADE SLIDESHOW
 * Smooth, endless rotation across the 4 hero photos with zero luminance dip.
 * Respects prefers-reduced-motion by keeping the opening slide gently static.
 */
function initHeroSlideshow() {
  const container = document.getElementById('hero-bg-slideshow');
  if (!container) return;

  const slides = Array.from(container.querySelectorAll('.hero-bg-slide'));
  if (slides.length < 2) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let currentIndex = 0;
  const displayDurationMs = 6500;
  const fadeDurationMs = 1900;

  setInterval(() => {
    const prevSlide = slides[currentIndex];
    const nextIndex = (currentIndex + 1) % slides.length;
    const nextSlide = slides[nextIndex];

    slides.forEach((slide) => {
      if (slide !== prevSlide && slide !== nextSlide) {
        slide.classList.remove('is-active', 'is-previous');
      }
    });

    prevSlide.classList.remove('is-active');
    prevSlide.classList.add('is-previous');

    // Force reflow so the incoming slide smoothly transitions from opacity 0 -> 1
    void nextSlide.offsetWidth;
    nextSlide.classList.add('is-active');

    setTimeout(() => {
      prevSlide.classList.remove('is-previous');
    }, fadeDurationMs);

    currentIndex = nextIndex;
  }, displayDurationMs);
}

/**
 * 4. STICKY HEADER SCROLL SHADOW
 */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function onScroll() {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/**
 * 4. MOBILE NAVIGATION DRAWER
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  const closeBtn = document.getElementById('drawer-close');

  if (!toggleBtn || !drawer) {
    return;
  }

  function setDrawerState(shouldOpen) {
    toggleBtn.setAttribute('aria-expanded', String(shouldOpen));
    drawer.setAttribute('aria-hidden', String(!shouldOpen));
    if (backdrop) {
      backdrop.setAttribute('aria-hidden', String(!shouldOpen));
      backdrop.classList.toggle('is-active', shouldOpen);
    }

    drawer.classList.toggle('is-open', shouldOpen);
    document.body.classList.toggle('nav-drawer-open', shouldOpen);

    if (shouldOpen && closeBtn) {
      closeBtn.focus();
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setDrawerState(!isExpanded);
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      setDrawerState(false);
      toggleBtn.focus();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', () => {
      setDrawerState(false);
      toggleBtn.focus();
    });
  }

  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setDrawerState(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerState(false);
      toggleBtn.focus();
    }
  });
}

/**
 * 5. ARTICLES LOADER & ACCESSIBLE ARTICLE READER MODAL
 */
function initArticlesAndModal() {
  const articlesGrid = document.getElementById('articles-grid');
  const modalBackdrop = document.getElementById('article-modal-backdrop');
  const modalClose = document.getElementById('article-modal-close');
  const modalCategory = document.getElementById('article-modal-category');
  const modalReadTime = document.getElementById('article-modal-readtime');
  const modalTitle = document.getElementById('article-modal-title');
  const modalBody = document.getElementById('article-modal-body');
  const modalTakeaway = document.getElementById('article-modal-takeaway');
  const modalCta = document.getElementById('article-modal-cta');

  if (!articlesGrid) {
    return;
  }

  let lastFocusedTrigger = null;

  function openArticleModal(articleId, triggerEl) {
    const article = activeArticles.find((item) => item.id === articleId);
    if (!article || !modalBackdrop) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    modalCategory.textContent = article.category || 'Guide';
    modalReadTime.textContent = article.readTime || '4 min read';
    modalTitle.textContent = article.title;

    const paragraphs = Array.isArray(article.body) ? article.body : [article.summary || ''];
    modalBody.innerHTML = paragraphs
      .map((para) => `<p>${escapeHTML(para)}</p>`)
      .join('');

    if (article.takeaway) {
      modalTakeaway.style.display = 'block';
      modalTakeaway.innerHTML = `<strong>${escapeHTML(article.takeaway.split(':')[0])}:</strong> ${escapeHTML(
        article.takeaway.split(':').slice(1).join(':').trim()
      )}`;
    } else {
      modalTakeaway.style.display = 'none';
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    if (modalClose) {
      modalClose.focus();
    }
  }

  function closeArticleModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains('is-open')) return;

    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');

    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  // Event delegation for opening any article card (works for both static & fetched cards)
  articlesGrid.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-article]');
    if (!trigger) return;
    const articleId = trigger.getAttribute('data-open-article');
    openArticleModal(articleId, trigger);
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeArticleModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeArticleModal();
      }
    });
  }

  if (modalCta) {
    modalCta.addEventListener('click', () => {
      closeArticleModal();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('is-open')) {
      closeArticleModal();
    }
  });

  // Render helper for fetched articles.json
  function renderArticles(articles) {
    articlesGrid.innerHTML = '';

    articles.forEach((article) => {
      const card = document.createElement('article');
      card.className = 'article-card';
      card.setAttribute('data-article-id', article.id || '');

      const safeId = escapeHTML(article.id || '');
      const safeTitle = escapeHTML(article.title);
      const safeCategory = escapeHTML(article.category || article.source || 'Guide');
      const safeSummary = escapeHTML(article.summary);
      const safeReadTime = escapeHTML(article.readTime || '4 min read');

      card.innerHTML = `
        <div class="article-header">
          <span class="source-badge">${safeCategory}</span>
          <span class="article-read-time">${safeReadTime}</span>
        </div>
        <h3 class="article-title">
          <button type="button" class="article-title-btn" data-open-article="${safeId}">
            ${safeTitle}
          </button>
        </h3>
        <p class="article-excerpt">${safeSummary}</p>
        <div class="article-footer">
          <button type="button" class="editorial-link" data-open-article="${safeId}">
            <span>Read Guide</span>
            <span class="arrow" aria-hidden="true">&rarr;</span>
          </button>
        </div>
      `;

      articlesGrid.appendChild(card);
    });
  }

  // Attempt to load dynamic articles from ./data/articles.json; fall back gracefully
  fetch('./data/articles.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((articles) => {
      if (Array.isArray(articles) && articles.length > 0) {
        activeArticles = articles;
        renderArticles(articles);
      }
    })
    .catch(() => {
      // Static HTML fallback cards and FALLBACK_ARTICLES remain active seamlessly
    });
}

/**
 * 6. CONSULTATION CONTACT FORM HANDLER
 */
function initContactForm() {
  const form = document.getElementById('consultation-form');
  if (!form) return;

  let statusContainer = document.getElementById('form-status');
  if (!statusContainer) {
    statusContainer = document.createElement('div');
    statusContainer.id = 'form-status';
    statusContainer.className = 'form-status-message';
    statusContainer.setAttribute('role', 'status');
    statusContainer.setAttribute('aria-live', 'polite');
    form.prepend(statusContainer);
  }

  function showStatus(type, message) {
    statusContainer.textContent = message;
    statusContainer.className = `form-status-message is-visible status-${type}`;
    statusContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function markFieldError(inputElement, errorMessage) {
    const parentGroup = inputElement.closest('.form-group');
    if (parentGroup) {
      parentGroup.classList.add('has-error');
      let errorSpan = parentGroup.querySelector('.field-error-message');
      if (!errorSpan) {
        errorSpan = document.createElement('span');
        errorSpan.className = 'field-error-message';
        parentGroup.appendChild(errorSpan);
      }
      errorSpan.textContent = errorMessage;
    }
    inputElement.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(inputElement) {
    const parentGroup = inputElement.closest('.form-group');
    if (parentGroup) {
      parentGroup.classList.remove('has-error');
      const errorSpan = parentGroup.querySelector('.field-error-message');
      if (errorSpan) errorSpan.remove();
    }
    inputElement.removeAttribute('aria-invalid');
  }

  const allInputs = form.querySelectorAll('input, select, textarea');
  allInputs.forEach((input) => {
    input.addEventListener('input', () => {
      clearFieldError(input);
      if (!form.querySelector('.has-error')) {
        statusContainer.className = 'form-status-message';
        statusContainer.textContent = '';
      }
    });
    input.addEventListener('change', () => clearFieldError(input));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const serviceInput = document.getElementById('service-needed');
    const messageInput = document.getElementById('message');

    let isValid = true;
    let firstInvalidElement = null;

    allInputs.forEach(clearFieldError);

    if (nameInput) {
      const nameVal = nameInput.value.trim();
      if (!nameVal || nameVal.length < 2) {
        markFieldError(nameInput, 'Please let me know your name.');
        isValid = false;
        if (!firstInvalidElement) firstInvalidElement = nameInput;
      }
    }

    if (emailInput) {
      const emailVal = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        markFieldError(emailInput, 'Please enter a valid email address (e.g., alex@example.com).');
        isValid = false;
        if (!firstInvalidElement) firstInvalidElement = emailInput;
      }
    }

    // Phone is optional, so only validate if the visitor typed something
    if (phoneInput && phoneInput.value.trim() !== '') {
      const cleanPhone = phoneInput.value.replace(/[\s\-\(\)\.\+]/g, '');
      if (cleanPhone.length < 7) {
        markFieldError(phoneInput, 'If including a phone number, please enter at least 7 digits.');
        isValid = false;
        if (!firstInvalidElement) firstInvalidElement = phoneInput;
      }
    }

    if (serviceInput && serviceInput.hasAttribute('required')) {
      if (!serviceInput.value || serviceInput.value.trim() === '') {
        markFieldError(serviceInput, 'Please pick an option above (choosing "I\'m not sure yet" is totally fine!).');
        isValid = false;
        if (!firstInvalidElement) firstInvalidElement = serviceInput;
      }
    }

    if (messageInput) {
      const messageVal = messageInput.value.trim();
      if (!messageVal || messageVal.length < 5) {
        markFieldError(messageInput, 'Please share a quick note about what brings you here.');
        isValid = false;
        if (!firstInvalidElement) firstInvalidElement = messageInput;
      }
    }

    if (!isValid) {
      showStatus('error', 'Please take a quick look at the highlighted fields above.');
      if (firstInvalidElement) firstInvalidElement.focus();
      return;
    }

    showStatus(
      'success',
      "Thanks so much for reaching out! I've received your message and will follow up with you personally soon."
    );
    form.reset();
  });
}

/**
 * 7. INITIALIZATION
 */
document.addEventListener('DOMContentLoaded', () => {
  initHeroSlideshow();
  initHeaderScroll();
  initMobileNav();
  initArticlesAndModal();
  initContactForm();
});
