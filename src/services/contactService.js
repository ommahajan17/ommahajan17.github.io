import { portfolio } from '../models/portfolioData.js';

/** Handles validation, optional Formspree/Web3Forms AJAX delivery, Gmail Web Compose, and mailto fallback. */
export const ContactService = {
  getDeliveryMode(profile = portfolio.profile) {
    const formspree = String(profile?.formspreeEndpoint || '').trim();
    if (/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(formspree)) {
      return { type: 'formspree', endpoint: formspree, isLiveApi: true };
    }
    const web3Key = String(profile?.web3formsAccessKey || '').trim();
    if (web3Key.length >= 16) {
      return { type: 'web3forms', accessKey: web3Key, endpoint: 'https://api.web3forms.com/submit', isLiveApi: true };
    }
    return { type: 'gmail', endpoint: '', isLiveApi: false };
  },

  validateFields(fields) {
    const errors = {};
    const name = String(fields?.name || '').trim();
    const email = String(fields?.email || '').trim();
    const message = String(fields?.message || '').trim();

    if (name.length < 2) errors.name = 'Please enter a name with at least 2 characters.';
    else if (name.length > 80) errors.name = 'Name must be 80 characters or fewer.';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
    else if (email.length > 120) errors.email = 'Email must be 120 characters or fewer.';

    if (message.length < 10) errors.message = 'Please add a little more detail (at least 10 characters).';
    else if (message.length > 2000) errors.message = 'Message must be 2,000 characters or fewer.';

    return errors;
  },

  createFormattedMessage({ name = '', email = '', message = '' } = {}) {
    const safeName = String(name || '').trim();
    const safeEmail = String(email || '').trim();
    const safeMessage = String(message || '').trim();
    const lines = ['Hi Om,', ''];
    if (safeMessage) lines.push(safeMessage);
    if (safeName || safeEmail) {
      lines.push('');
      if (safeName) lines.push(`Name: ${safeName}`);
      if (safeEmail) lines.push(`Email: ${safeEmail}`);
    }
    return lines.join('\n');
  },

  createMailtoUrl({ name = '', email = '', message = '', recipient = portfolio.profile.email } = {}) {
    const safeName = String(name || '').trim();
    const subject = safeName ? `Portfolio enquiry from ${safeName}` : 'Portfolio enquiry';
    const body = this.createFormattedMessage({ name, email, message });
    return `mailto:${encodeURIComponent(recipient).replace(/%40/gi, '@')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },

  createGmailComposeUrl({ name = '', email = '', message = '', recipient = portfolio.profile.email } = {}) {
    const safeName = String(name || '').trim();
    const subject = safeName ? `Portfolio enquiry from ${safeName}` : 'Portfolio enquiry — Om Mahajan';
    const body = this.createFormattedMessage({ name, email, message });
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },

  async sendMessage({ name, email, message, honey = '', profile = portfolio.profile } = {}) {
    // Honeypot anti-spam trap: silently report success without sending to bots.
    if (String(honey || '').trim()) {
      return { ok: true, status: 'sent', message: 'Message received.' };
    }

    const mode = this.getDeliveryMode(profile);
    if (!mode.isLiveApi) {
      return { ok: true, status: 'gmail_ready', message: 'Your pre-filled message is ready to send in Gmail.' };
    }

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;

    const payload = mode.type === 'web3forms'
      ? {
          access_key: mode.accessKey,
          name: String(name || '').trim(),
          email: String(email || '').trim(),
          message: String(message || '').trim(),
          subject: `New portfolio message from ${String(name || '').trim()}`,
          from_name: 'Om Mahajan Portfolio',
          botcheck: ''
        }
      : {
          name: String(name || '').trim(),
          email: String(email || '').trim(),
          message: String(message || '').trim(),
          _subject: `New portfolio message from ${String(name || '').trim()}`
        };

    try {
      const response = await fetch(mode.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload),
        ...(controller ? { signal: controller.signal } : {})
      });

      const data = await response.json().catch(() => null);
      const succeeded = response.ok && (mode.type === 'formspree' || data?.success === true);
      if (succeeded) {
        return {
          ok: true,
          status: 'sent',
          message: 'Your message was sent directly to Om Mahajan\'s inbox!'
        };
      }
      return {
        ok: false,
        status: 'error',
        message: String(data?.message || data?.error || 'Direct delivery could not complete right now.')
      };
    } catch (error) {
      if (error?.name === 'AbortError') {
        return { ok: false, status: 'timeout', message: 'The request timed out.' };
      }
      return { ok: false, status: 'network_error', message: 'Could not reach the direct mail endpoint.' };
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }
};
