import { config } from '../config/env.js'
import { connectDatabase } from '../config/database.js'
import { ROLES } from '../constants/roles.js'
import { User } from '../models/User.js'
import { hashPassword } from '../utils/password.js'

async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD || ADMIN_PASSWORD.length < 12) {
    throw new Error('Set ADMIN_NAME, ADMIN_EMAIL, and an ADMIN_PASSWORD of at least 12 characters.')
  }

  await connectDatabase()
  const email = ADMIN_EMAIL.trim().toLowerCase()
  if (await User.exists({ email })) {
    throw new Error(`A user with ${email} already exists; no account was changed.`)
  }

  const password = await hashPassword(ADMIN_PASSWORD)
  await User.create({ name: ADMIN_NAME.trim(), email, password, role: ROLES.ADMIN })
  console.log(`Admin account created for ${email}`)
}

seedAdmin()
  .catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
  .finally(async () => {
    const mongoose = await import('mongoose')
    await mongoose.default.disconnect()
  })
