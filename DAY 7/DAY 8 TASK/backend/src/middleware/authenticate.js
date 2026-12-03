import { User } from '../models/User.js'
import { AUTH_COOKIE } from '../utils/cookie.js'
import { verifyToken } from '../utils/jwt.js'

export async function authenticate(req, res, next) {
  const token = req.cookies[AUTH_COOKIE]
  if (!token) {
    return res.status(401).json({ message: 'Please sign in to continue.' })
  }

  try {
    const payload = verifyToken(token)
    const user = await User.findById(payload.sub)
    if (!user) {
      return res.status(401).json({ message: 'Your session is no longer valid.' })
    }

    req.user = user
    return next()
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Your session has expired. Please sign in again.' })
    }
    return next(error)
  }
}
