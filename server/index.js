import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

import { createDashboardData } from './data/posData.js'

const app = express()
const port = Number(process.env.PORT ?? 3001)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const distPath = path.join(__dirname, '..', 'dist')

app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({
    status: 'ok',
    service: 'POS Kasir API',
    timestamp: new Date().toISOString(),
  })
})

app.get('/api/dashboard', (_request, response) => {
  response.json(createDashboardData())
})

if (existsSync(distPath)) {
  app.use(express.static(distPath))

  app.get(/^(?!\/api).*/, (_request, response) => {
    response.sendFile(path.join(distPath, 'index.html'))
  })
}

app.listen(port, () => {
  console.log(`POS server berjalan di http://localhost:${port}`)
})
