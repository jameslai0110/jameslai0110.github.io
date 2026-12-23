// Copy this file to contact.local.js (git-ignored) and fill in real values.
// It is loaded only when building private PDFs on localhost.
const CONTACT = {
  email: 'you@example.com',
  phone: '+886 900 000 000',
};

if (typeof window !== 'undefined') window.CONTACT = CONTACT;
if (typeof module !== 'undefined' && module.exports) module.exports = CONTACT;
