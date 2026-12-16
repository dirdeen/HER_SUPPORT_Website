// Mobile nav toggle
const toggleBtn = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
toggleBtn?.addEventListener('click', () => {
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!expanded));
    navLinks?.classList.toggle('open');
});

// Reply preference pills
const replyPills = document.querySelectorAll('.reply-pill');
const replyPreferenceInput = document.getElementById('replyPreference');
replyPills.forEach((pill) => {
    pill.addEventListener('click', () => {
    replyPills.forEach((p) => {
        p.classList.remove('active');
        p.textContent = p.dataset.reply || '';
    });
    pill.classList.add('active');
    const selectedReply = pill.dataset.reply || '';
    if (replyPreferenceInput) replyPreferenceInput.value = selectedReply;
    pill.textContent = `✓ ${selectedReply}`;
    });
});

// Anonymous switch disables optional name/email inputs
const anonSwitch = document.getElementById('anonContactSwitch');
const nameInput = document.getElementById('senderName');
const emailInput = document.getElementById('senderEmail');

anonSwitch?.addEventListener('change', () => {
    const isAnon = anonSwitch.checked;
    if (nameInput) nameInput.disabled = isAnon;
    if (emailInput) emailInput.disabled = isAnon;
});
