export async function apiRequest(method: string, url: string, data?: any) {
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || `Request failed with status ${response.status}`);
  }

  return response;
}

export async function signup(email: string, password: string, companyName?: string) {
  const response = await apiRequest('POST', '/api/auth/signup', { email, password, companyName });
  return await response.json();
}

export async function login(email: string, password: string) {
  const response = await apiRequest('POST', '/api/auth/login', { email, password });
  return await response.json();
}

export async function logout() {
  const response = await apiRequest('POST', '/api/auth/logout');
  return await response.json();
}

export async function getMe() {
  const response = await apiRequest('GET', '/api/auth/me');
  return await response.json();
}

export async function getSubscription() {
  const response = await apiRequest('GET', '/api/subscription');
  return await response.json();
}

export async function getProducts() {
  const response = await apiRequest('GET', '/api/products');
  return await response.json();
}

export async function createCheckout(priceId: string, planType: string) {
  const response = await apiRequest('POST', '/api/checkout', { priceId, planType });
  return await response.json();
}

export async function createCustomerPortal() {
  const response = await apiRequest('POST', '/api/customer-portal');
  return await response.json();
}

export async function bypassPayment(code: string) {
  const response = await apiRequest('POST', '/api/bypass-payment', { code });
  return await response.json();
}

export async function getSafetyMinutes(limit?: number) {
  const url = limit ? `/api/safety-minutes?limit=${limit}` : '/api/safety-minutes';
  const response = await apiRequest('GET', url);
  return await response.json();
}

export async function sendMinutesNow() {
  const response = await apiRequest('POST', '/api/send-minutes-now');
  return await response.json();
}
