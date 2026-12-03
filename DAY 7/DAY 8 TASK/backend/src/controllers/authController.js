import { User } from '../models/User.js'
import { clearAuthCookie, setAuthCookie } from '../utils/cookie.js'
import { createToken } from '../utils/jwt.js'
import { comparePassword, hashPassword } from '../utils/password.js'
import { publicUser } from '../utils/publicUser.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body

    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      name.trim().length < 2 ||
      name.trim().length > 80 ||
      !emailPattern.test(email.trim()) ||
      password.length < 8 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      return res.status(400).json({
        message: 'Enter a valid name and email, and a password of at least 8 characters (maximum 72 bytes).',
      })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const existingUser = await User.exists({ email: normalizedEmail })
    if (existingUser) {
      return res.status(409).json({ message: 'An account with that email already exists.' })
    }

    const hashedPassword = await hashPassword(password)
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    })

    return res.status(201).json({
      message: 'Account created. You can now sign in.',
      user: publicUser(user),
    })
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ message: 'An account with that email already exists.' })
    }
    return next(error)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body
    if (typeof email !== 'string' || typeof password !== 'string') {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password')
    if (!user || !(await comparePassword(password, user.password))) {
      return res.status(401).json({ message: 'Email or password is incorrect.' })
    }

    setAuthCookie(res, createToken(user.id))
    return res.json({ message: 'Signed in successfully.', user: publicUser(user) })
  } catch (error) {
    return next(error)
  }
}

export async function currentUser(req, res) {
  return res.json({ user: publicUser(req.user) })
}

export function logout(_req, res) {
  clearAuthCookie(res)
  return res.json({ message: 'Signed out successfully.' })
}
