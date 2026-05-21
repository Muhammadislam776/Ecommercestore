export type PaymentDraft = {
  orderId: string;
  clientSecret?: string;
  checkoutUrl?: string;
};

const PAYMENT_DRAFT_KEY = 'aurelia-payment-draft';

export function savePaymentDraft(draft: PaymentDraft) {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.setItem(PAYMENT_DRAFT_KEY, JSON.stringify(draft));
}

export function readPaymentDraft() {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = window.sessionStorage.getItem(PAYMENT_DRAFT_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as PaymentDraft;
  } catch {
    return null;
  }
}

export function clearPaymentDraft() {
  if (typeof window === 'undefined') {
    return;
  }

  window.sessionStorage.removeItem(PAYMENT_DRAFT_KEY);
}
