import emailjs from '@emailjs/browser';

export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || ''
};

export function hasEmailjsConfig() {
  return Boolean(
    emailjsConfig.serviceId && emailjsConfig.templateId && emailjsConfig.publicKey
  );
}

export function logEmailjsConfig() {
  console.log('[contact] EmailJS config', {
    serviceId: emailjsConfig.serviceId,
    templateId: emailjsConfig.templateId,
    publicKeyPresent: Boolean(emailjsConfig.publicKey)
  });
}

export function readContactFormData(formElement) {
  const formData = new FormData(formElement);
  return {
    user_name: String(formData.get('user_name') || '').trim(),
    user_email: String(formData.get('user_email') || '').trim(),
    subject: String(formData.get('subject') || '').trim(),
    message: String(formData.get('message') || '').trim()
  };
}

export async function sendContactEmail(formElement) {
  if (!formElement) {
    throw new Error('Contact form reference is missing');
  }

  if (!hasEmailjsConfig()) {
    throw new Error('Missing EmailJS environment variables.');
  }

  const payload = readContactFormData(formElement);
  const response = await emailjs.send(
    emailjsConfig.serviceId,
    emailjsConfig.templateId,
    payload,
    emailjsConfig.publicKey
  );

  return response;
}
