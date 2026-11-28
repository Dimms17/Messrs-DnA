/**
 * Toggles the mobile navigation drawer.
 */
function toggleMobileMenu(forceState) {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('mobile-menu-btn');
  const openIcon = document.getElementById('menu-icon-open');
  const closeIcon = document.getElementById('menu-icon-close');

  const shouldOpen = typeof forceState === 'boolean' ? forceState : drawer.classList.contains('hidden');

  if (shouldOpen) {
    drawer.classList.remove('hidden');
    openIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
  } else {
    drawer.classList.add('hidden');
    openIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
  }
}

/**
 * Compiles Contact Enquiry Form fields into a pre-filled mailto: redirect
 * and displays the on-page acknowledgement banner.
 */
function handleEnquirySubmit(event) {
  event.preventDefault();

  const recipient = 'danialsyamim.law@gmail.com';
  const name = document.getElementById('enquiry-name').value.trim();
  const email = document.getElementById('enquiry-email').value.trim();
  const phone = document.getElementById('enquiry-phone').value.trim();
  const subjectCategory = document.getElementById('enquiry-subject').value;
  const message = document.getElementById('enquiry-message').value.trim();

  const subject = encodeURIComponent(`${subjectCategory} — ${name}`);
  const body = encodeURIComponent(
    `Full Name: ${name}\n` +
    `Email Address: ${email}\n` +
    `Telephone: ${phone}\n` +
    `Subject: ${subjectCategory}\n\n` +
    `Message:\n${message}`
  );

  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

  const form = document.getElementById('legal-enquiry-form');
  const confirmation = document.getElementById('enquiry-confirmation');

  form.classList.add('hidden');
  confirmation.classList.remove('hidden');
  confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * Resets the Enquiry Form if the user wishes to submit another message.
 */
function resetEnquiryForm() {
  const form = document.getElementById('legal-enquiry-form');
  const confirmation = document.getElementById('enquiry-confirmation');

  form.reset();
  confirmation.classList.add('hidden');
  form.classList.remove('hidden');
}

/**
 * Opens the Privacy Notice or Legal Disclaimer modal.
 */
function openLegalModal(type) {
  const backdrop = document.getElementById('legal-modal-backdrop');
  const privacyContent = document.getElementById('modal-content-privacy');
  const disclaimerContent = document.getElementById('modal-content-disclaimer');

  privacyContent.classList.add('hidden');
  disclaimerContent.classList.add('hidden');

  if (type === 'privacy') {
    privacyContent.classList.remove('hidden');
  } else {
    disclaimerContent.classList.remove('hidden');
  }

  backdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

/**
 * Closes the legal modal.
 */
function closeLegalModal() {
  const backdrop = document.getElementById('legal-modal-backdrop');
  backdrop.classList.add('hidden');
  document.body.style.overflow = '';
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLegalModal();
  }
});