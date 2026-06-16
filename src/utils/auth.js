const AUTH_KEY = 'nuevo_user'
const USERS_KEY = 'nuevo_users'

export function getStoredUser() {
  try {
    const data = localStorage.getItem(AUTH_KEY)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

export function setStoredUser(user) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user))
}

export function clearStoredUser() {
  localStorage.removeItem(AUTH_KEY)
}

function getRegisteredUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function registerWithEmail({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase()
  const users = getRegisteredUsers()

  if (users.some((user) => user.email === normalizedEmail)) {
    return { error: 'An account with this email already exists. Please log in.' }
  }

  const newUser = {
    name: name.trim(),
    email: normalizedEmail,
    password,
    createdAt: new Date().toISOString(),
  }

  localStorage.setItem(USERS_KEY, JSON.stringify([newUser, ...users]))

  return {
    user: {
      name: newUser.name,
      email: newUser.email,
      provider: 'email',
      loggedInAt: new Date().toISOString(),
    },
  }
}

export function loginWithEmail(email, password) {
  const normalizedEmail = email.trim().toLowerCase()
  const users = getRegisteredUsers()
  const account = users.find(
    (user) => user.email === normalizedEmail && user.password === password,
  )

  if (!account) {
    return { error: 'Invalid email or password. Please try again.' }
  }

  return {
    user: {
      name: account.name,
      email: account.email,
      provider: 'email',
      loggedInAt: new Date().toISOString(),
    },
  }
}
