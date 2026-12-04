export class OtpProviderError extends Error {
  constructor(message, { status, cause } = {}) {
    super(message, { cause });
    this.name = 'OtpProviderError';
    this.status = status;
  }
}

export class Msg91Client {
  constructor({
    authKey,
    templateId,
    otpLength = 6,
    expiryMinutes = 5,
    sendUrl = 'https://control.msg91.com/api/v5/otp',
    verifyUrl = 'https://control.msg91.com/api/v5/otp/verify',
    fetchImpl = fetch,
  }) {
    this.authKey = authKey;
    this.templateId = templateId;
    this.otpLength = otpLength;
    this.expiryMinutes = expiryMinutes;
    this.sendUrl = sendUrl;
    this.verifyUrl = verifyUrl;
    this.fetchImpl = fetchImpl;
  }

  async requestOtp(phone) {
    const url = new URL(this.sendUrl);
    url.searchParams.set('template_id', this.templateId);
    url.searchParams.set('mobile', phone.slice(1));
    url.searchParams.set('otp_length', String(this.otpLength));
    url.searchParams.set('otp_expiry', String(this.expiryMinutes));

    const response = await this.#request(url, { method: 'POST' });
    if (!isSuccess(response.body)) {
      throw new OtpProviderError('The SMS provider could not send an OTP.', {
        status: response.status,
      });
    }

    return response.body.request_id ?? null;
  }

  async verifyOtp(phone, otp) {
    const url = new URL(this.verifyUrl);
    url.searchParams.set('mobile', phone.slice(1));
    url.searchParams.set('otp', otp);

    const response = await this.#request(url, { method: 'GET' });
    return isSuccess(response.body);
  }

  async #request(url, options) {
    let response;
    try {
      response = await this.fetchImpl(url, {
        ...options,
        headers: {
          Accept: 'application/json',
          authkey: this.authKey,
        },
        signal: AbortSignal.timeout(10_000),
      });
    } catch (error) {
      throw new OtpProviderError('The SMS provider is unavailable.', {
        cause: error,
      });
    }

    let body;
    try {
      body = await response.json();
    } catch (error) {
      throw new OtpProviderError('The SMS provider returned an invalid response.', {
        status: response.status,
        cause: error,
      });
    }

    if (!response.ok) {
      throw new OtpProviderError('The SMS provider request failed.', {
        status: response.status,
      });
    }

    return { status: response.status, body };
  }
}

function isSuccess(body) {
  return typeof body?.type === 'string' && body.type.toLowerCase() === 'success';
}
