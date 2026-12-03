const API_BASE = '/api'

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    })
  } catch {
    throw new Error('Unable to reach the server. Check that the backend is running.')
  }

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.')
  }
  return data
}

export const authApi = {
  register: (details) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(details) }),
  login: (details) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(details) }),
  me: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),
  users: () => request('/admin/users'),
}
