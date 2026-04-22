import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 5000
const DB_FILE = path.join(__dirname, 'db.json')

// ===== MIDDLEWARE =====
app.use(cors())
app.use(express.json())

// ===== BASE DE DATOS SIMPLE (JSON) =====
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ mensajes: [], visitas: 0, testResults: [] }))
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'))
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

// ===== RUTAS =====

// POST /api/contacto — guarda el mensaje
app.post('/api/contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body
  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' })
  }
  const db = readDB()
  db.mensajes.push({
    id: Date.now(),
    nombre,
    email,
    mensaje,
    fecha: new Date().toISOString()
  })
  writeDB(db)
  console.log(`📩 Nuevo mensaje de ${nombre} (${email})`)
  res.json({ ok: true, mensaje: '¡Mensaje recibido! Te responderemos pronto.' })
})

// GET /api/visitas — registra y devuelve el contador
app.get('/api/visitas', (req, res) => {
  const db = readDB()
  db.visitas += 1
  writeDB(db)
  res.json({ visitas: db.visitas })
})

// POST /api/test-result — guarda resultado del test
app.post('/api/test-result', (req, res) => {
  const { score, total, porcentaje } = req.body
  const db = readDB()
  db.testResults.push({
    id: Date.now(),
    score,
    total,
    porcentaje,
    fecha: new Date().toISOString()
  })
  writeDB(db)
  res.json({ ok: true })
})

// GET /api/stats — estadísticas públicas del test
app.get('/api/stats', (req, res) => {
  const db = readDB()
  const results = db.testResults
  if (results.length === 0) return res.json({ promedio: 0, total: 0, visitas: db.visitas })
  const promedio = Math.round(results.reduce((a, b) => a + b.porcentaje, 0) / results.length)
  res.json({ promedio, total: results.length, visitas: db.visitas })
})

// GET /api/mensajes — ver mensajes (admin)
app.get('/api/mensajes', (req, res) => {
  const db = readDB()
  res.json(db.mensajes)
})

app.listen(PORT, () => {
  console.log(`🚀 SafeRed API corriendo en http://localhost:${PORT}`)
  console.log(`📋 Rutas disponibles:`)
  console.log(`   POST /api/contacto`)
  console.log(`   GET  /api/visitas`)
  console.log(`   POST /api/test-result`)
  console.log(`   GET  /api/stats`)
})