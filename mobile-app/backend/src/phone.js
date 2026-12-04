export class InvalidPhoneError extends Error {
  constructor() {
    super('Enter a valid 10-digit Indian mobile number.');
    this.name = 'InvalidPhoneError';
  }
}

export function normalizeIndianPhone(value) {
  const compact = String(value ?? '').replace(/[\s()-]/g, '');
  const national = compact.startsWith('+91')
    ? compact.slice(3)
    : compact.startsWith('91') && compact.length === 12
      ? compact.slice(2)
      : compact;

  if (!/^[6-9]\d{9}$/.test(national)) {
    throw new InvalidPhoneError();
  }

  return `+91${national}`;
}

export function toMsg91Mobile(phone) {
  return phone.slice(1);
}
