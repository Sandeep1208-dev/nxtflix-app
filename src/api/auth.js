const AUTH_ENDPOINT = 'https://serverless-api-teal.vercel.app/api/auth/signin'

/**
 * Signs a user in against the Nxtflix auth API.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<{token: string, user: object}>}
 */
export async function signIn(email, password) {
  const response = await fetch(AUTH_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  })

  const body = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(body.message || body.error || 'Something went wrong. Please try again.')
  }

  const token =
    body.jwt_token ||
    body.token ||
    body.jwtToken ||
    body?.data?.token ||
    body?.data?.jwt_token ||
    body?.data?.jwtToken

  if (!token) {
    throw new Error('Login succeeded but no token was returned.')
  }

  const user = body?.data?.user || body.user || null

  return { token, user }
}
