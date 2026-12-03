import jwt from 'jsonwebtoken'
import { config } from '../config/env.js'

export function createToken(userId) {
  return jwt.sign({}, config.jwtSecret, {
    subject: userId.toString(),
    expiresIn: config.jwtExpiresIn,
  })
}

export function verifyToken(token) {
  return jwt.verify(token, config.jwtSecret)
}
