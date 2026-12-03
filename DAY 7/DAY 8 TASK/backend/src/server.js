import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import { connectDatabase } from './config/database.js'
import { config } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import adminRoutes from './routes/adminRoutes.js'
import authRoutes from './routes/authRoutes.js'

const app = express()

app.use(cors({ origin: config.clientOrigin, credentials: true }))
app.use(express.json({ limit: '10kb' }))
app.use(cookieParser())
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/auth', authRoutes)
app.use('/api/admin', adminRoutes)
app.use((_req, res) => res.status(404).json({ message: 'Route not found.' }))
app.use(errorHandler)

await connectDatabase()
app.listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`)
})
