export function errorHandler(error, _req, res, _next) {
  console.error(error)
  return res.status(500).json({ message: 'An unexpected server error occurred.' })
}
