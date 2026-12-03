import { Router } from 'express'
import { User } from '../models/User.js'
import { authenticate } from '../middleware/authenticate.js'
import { authorize } from '../middleware/authorize.js'
import { ROLES } from '../constants/roles.js'
import { publicUser } from '../utils/publicUser.js'

const router = Router()

router.get('/users', authenticate, authorize(ROLES.ADMIN), async (_req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).limit(100)
    return res.json({ users: users.map(publicUser) })
  } catch (error) {
    return next(error)
  }
})

export default router
