import express from 'express'
import multer from 'multer'
import cors from 'cors'
import { createWorker } from 'tesseract.js'
import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
})

let tesseractWorker = null

async function initTesseract() {
  if (!tesseractWorker) {
    tesseractWorker = await createWorker('eng', 1, {
      corePath: './node_modules/tesseract.js-core',
    })
  }
  return tesseractWorker
}

async function preprocessImage(imageBuffer) {
  return await sharp(imageBuffer)
    .grayscale()
    .threshold(150)
    .sharpen()
    .toBuffer()
}

app.post('/solve', upload.single('captcha'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided' })
    }

    const worker = await initTesseract()
    
    const processedImage = await preprocessImage(req.file.buffer)
    
    const result = await worker.recognize(processedImage, 'eng')
    
    let solution = result.data.text
      .replace(/\n/g, '')
      .trim()
      .toUpperCase()
    
    solution = solution.replace(/[^A-Z0-9]/g, '')

    res.json({
      success: true,
      solution: solution,
      confidence: (result.data.confidence).toFixed(2),
      text: result.data.text,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error:', error.message)
    res.status(500).json({ 
      success: false, 
      error: error.message 
    })
  }
})

app.post('/solve-url', express.json(), async (req, res) => {
  try {
    const { imageUrl } = req.body
    if (!imageUrl) {
      return res.status(400).json({ error: 'No image URL provided' })
    }

    const response = await fetch(imageUrl)
    const imageBuffer = await response.buffer()
    
    const worker = await initTesseract()
    const processedImage = await preprocessImage(imageBuffer)
    const result = await worker.recognize(processedImage, 'eng')
    
    let solution = result.data.text
      .replace(/\n/g, '')
      .trim()
      .toUpperCase()
    
    solution = solution.replace(/[^A-Z0-9]/g, '')

    res.json({
      success: true,
      solution: solution,
      confidence: (result.data.confidence).toFixed(2),
      text: result.data.text,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error:', error.message)
    res.status(500).json({ 
      success: false, 
      error: error.message 
    })
  }
})

app.get('/health', (req, res) => {
  res.json({ status: 'running', port: PORT })
})

app.listen(PORT, () => {
  console.log(`🔧 CAPTCHA Solver API running on http://localhost:${PORT}`)
  console.log(`POST http://localhost:${PORT}/solve - Upload image file`)
  console.log(`POST http://localhost:${PORT}/solve-url - Send image URL`)
  console.log(`GET http://localhost:${PORT}/health - Health check`)
})

process.on('SIGINT', async () => {
  if (tesseractWorker) {
    await tesseractWorker.terminate()
  }
  process.exit(0)
})
