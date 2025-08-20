const tabItems = document.querySelectorAll(".tab-item");
const tabContentItems = document.querySelectorAll(".tab-content-item");

// Select tab content item
function selectItem(e) {
  removeBorder();
  removeShow();
  this.classList.add("tab-border");
  // Map button id to content id suffix
  const baseId = this.id; // e.g., tab-tv
  const contentId = `${baseId}-content`; // tab-tv-content
  const tabContentItem = document.getElementById(contentId);
  if (tabContentItem) {
    tabContentItem.classList.add("show");
  }
}

function removeBorder() {
  tabItems.forEach((item) => {
    item.classList.remove("tab-border");
  });
}

function removeShow() {
  tabContentItems.forEach((item) => {
    item.classList.remove("show");
  });
}

if (tabItems && tabItems.length) {
  tabItems.forEach((item) => {
    item.addEventListener("click", selectItem);
  });
}

// FAQ Accordion
const accordionQuestions = document.querySelectorAll('.accordion-question');
if (accordionQuestions && accordionQuestions.length) {
  accordionQuestions.forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.accordion-item');
      const expanded = button.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.accordion-item').forEach((i) => {
        i.classList.remove('active');
        const q = i.querySelector('.accordion-question');
        const a = i.querySelector('.accordion-answer');
        if (q) q.setAttribute('aria-expanded', 'false');
        if (a) a.setAttribute('aria-hidden', 'true');
      });
      if (!expanded && item) {
        item.classList.add('active');
        const ans = item.querySelector('.accordion-answer');
        button.setAttribute('aria-expanded', 'true');
        if (ans) ans.setAttribute('aria-hidden', 'false');
      }
    });
  });
}

// Email capture forms
function handleEmailFormSubmit(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.email-input');
    const email = input && input.value ? input.value.trim() : '';
    if (!email) {
      alert('Please enter a valid email address.');
      return;
    }
    window.location.href = `#/signup?email=${encodeURIComponent(email)}`;
  });
}

handleEmailFormSubmit('hero-email-form');
handleEmailFormSubmit('faq-email-form');
handleEmailFormSubmit('banner-email-form');

// Carousel controls
function setupCarouselButtons() {
  const buttons = document.querySelectorAll('.carousel-btn');
  if (!buttons || !buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const row = document.getElementById(targetId);
      if (!row) return;
      const card = row.querySelector('.card');
      const delta = card ? card.getBoundingClientRect().width + 12 : 200;
      const direction = btn.classList.contains('next') ? 1 : -1;
      row.scrollBy({ left: direction * delta * 3, behavior: 'smooth' });
    });
  });
}

setupCarouselButtons();
