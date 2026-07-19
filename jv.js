const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('open');
  });
});

// Contact form handlers: direct email via FormSubmit.co and WhatsApp
const contactForm = document.getElementById('contact-form');
const sendEmailDirectBtn = document.getElementById('send-email-direct');
const sendWhatsAppBtn = document.getElementById('send-whatsapp');

function getFormValues() {
  const form = contactForm;
  if (!form) return null;
  const name = form.querySelector('input[name="name"]')?.value.trim() || '';
  const email = form.querySelector('input[name="email"]')?.value.trim() || '';
  const message = form.querySelector('textarea[name="message"]')?.value.trim() || '';
  return { form, name, email, message };
}

sendEmailDirectBtn?.addEventListener('click', () => {
  const vals = getFormValues();
  if (!vals) return;
  const { form, name, email, message } = vals;
  if (!message) { alert('Please enter a message before sending.'); return; }

  // Use FormSubmit.co to send form directly to the email address.
  // This opens in a new tab; the recipient will need to verify the first submission.
  form.action = 'https://formsubmit.co/nankundabell@gmail.com';
  form.method = 'POST';
  form.target = '_blank';
  // add a subject field if not present
  let subj = form.querySelector('input[name="_subject"]');
  if (!subj) {
    subj = document.createElement('input');
    subj.type = 'hidden';
    subj.name = '_subject';
    form.appendChild(subj);
  }
  subj.value = `Website contact from ${name || 'Visitor'}`;
  form.submit();
});

sendWhatsAppBtn?.addEventListener('click', () => {
  const vals = getFormValues();
  if (!vals) return;
  const { name, email, message } = vals;
  if (!message) { alert('Please enter a message before sending.'); return; }
  const fullMessage = `${message}\n\nFrom: ${name}\nEmail: ${email}`;
  const phone = '256703870830';
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(fullMessage)}`;
  window.open(waUrl, '_blank');
});

// Wrap small words (1-3 letters) in <strong> within main content
function wrapSmallWordsInMain() {
  const container = document.querySelector('main');
  if (!container) return;

  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null);
  const excludedTags = new Set(['A','BUTTON','INPUT','TEXTAREA','SELECT','CODE','PRE','SCRIPT','STYLE','STRONG','B','IMG']);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const parent = node.parentElement;
    if (!parent) return;
    // skip if inside excluded tags
    for (let el = parent; el; el = el.parentElement) {
      if (excludedTags.has(el.tagName)) return;
    }
    const text = node.nodeValue;
    // replace only alphabetic words 1-3 letters long
      // Wrap only 1-2 letter alphabetic words
    const replaced = text.replace(/\b([A-Za-z]{1,2})\b/g, '<strong>$1</strong>');
    if (replaced !== text) {
      const span = document.createElement('span');
      span.innerHTML = replaced.replace(/\n/g, '<br>');
      parent.replaceChild(span, node);
    }
  });
}

document.addEventListener('DOMContentLoaded', wrapSmallWordsInMain);
