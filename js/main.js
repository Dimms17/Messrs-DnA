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
async function handleEnquirySubmit(event) {
  event.preventDefault();

  const form = document.getElementById('legal-enquiry-form');
  const confirmation = document.getElementById('enquiry-confirmation');
  const submitBtn = form.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.textContent;

  const name = document.getElementById('enquiry-name').value.trim();
  const email = document.getElementById('enquiry-email').value.trim();
  const phone = document.getElementById('enquiry-phone').value.trim();
  const subjectCategory = document.getElementById('enquiry-subject').value;
  const message = document.getElementById('enquiry-message').value.trim();

  submitBtn.disabled = true;
  submitBtn.textContent = 'Transmitting...';

  try {
    const response = await fetch('https://formsubmit.co/ajax/e9d3eb8a7f289e3723875853f4a986fa', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        telephone: phone,
        category: subjectCategory,
        _subject: `${subjectCategory} — ${name}`,
        message: message
      })
    });

    const result = await response.json();

    if (response.ok && result.success) {
      form.classList.add('hidden');
      confirmation.classList.remove('hidden');
      confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      throw new Error(result.message || 'Submission failed');
    }
  } catch (error) {
    alert('Unable to transmit enquiry right now. Please email danialsyamim.law@gmail.com directly.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalBtnText;
  }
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
