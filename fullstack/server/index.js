import 'dotenv/config'
import express from 'express'

const app = express()
app.use(express.json())

app.get('/api/health', (_req, res) => res.json({ ok: true }))

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))
