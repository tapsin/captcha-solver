const express = require('express')
const multer = require('multer')
const cors = require('cors')
const { createWorker } = require('tesseract.js')
const { read } = require('jimp')

let tesseractWorker = null

async function initTesseract() {
  if (!tesseractWorker) {
    tesseractWorker = await createWorker('eng', 1)
  }
  return tesseractWorker
}

async function preprocessImage(imageBuffer) {
  const image = await read(imageBuffer)
  return await image
    .greyscale()
    .contrast({ delta: 0.5 })
    .sharpen({ sigma: 2 })
    .toBuffer('image/png')
}

async function startServer(port) {
  const app = express()
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } })

  app.use(cors())
  app.use(express.json())

  app.post('/solve', upload.single('captcha'), async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ error: 'No image provided' })

      const worker = await initTesseract()
      const processedImage = await preprocessImage(req.file.buffer)
      const result = await worker.recognize(processedImage, 'eng')

      let solution = result.data.text.replace(/\n/g, '').trim().toUpperCase()
      solution = solution.replace(/[^A-Z0-9]/g, '')

      res.json({
        success: true,
        solution: solution,
        confidence: (result.data.confidence).toFixed(2),
        text: result.data.text,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  })

  app.post('/solve-url', express.json(), async (req, res) => {
    try {
      const { imageUrl } = req.body
      if (!imageUrl) return res.status(400).json({ error: 'No image URL provided' })

      const response = await fetch(imageUrl)
      const imageBuffer = await response.buffer()

      const worker = await initTesseract()
      const processedImage = await preprocessImage(imageBuffer)
      const result = await worker.recognize(processedImage, 'eng')

      let solution = result.data.text.replace(/\n/g, '').trim().toUpperCase()
      solution = solution.replace(/[^A-Z0-9]/g, '')

      res.json({
        success: true,
        solution: solution,
        confidence: (result.data.confidence).toFixed(2),
        text: result.data.text,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  })

  app.post('/recaptcha', express.json(), async (req, res) => {
    try {
      const { captchaUrl, apiKey } = req.body
      if (!captchaUrl || !apiKey) return res.status(400).json({ error: 'Missing captchaUrl or apiKey' })

      const formData = new URLSearchParams()
      formData.append('clientkey', apiKey)
      formData.append('captchaurl', captchaUrl)
      formData.append('method', 'recaptcha')

      const response = await fetch('http://api.2captcha.com/in.php', {
        method: 'POST',
        body: formData
      })
      const captchaId = await response.text()

      if (captchaId.includes('ERROR')) {
        return res.status(400).json({ success: false, error: captchaId })
      }

      await new Promise(r => setTimeout(r, 3000))

      let result = null
      for (let i = 0; i < 20; i++) {
        const checkResponse = await fetch(`http://api.2captcha.com/res.php?key=${apiKey}&action=get&captchaid=${captchaId}&json=1`)
        result = await checkResponse.json()

        if (result.status === 0) {
          await new Promise(r => setTimeout(r, 2000))
          continue
        }
        break
      }

      res.json({
        success: result.status === 1,
        token: result.request,
        captchaId: captchaId,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      res.status(500).json({ success: false, error: error.message })
    }
  })

  app.get('/health', (req, res) => {
    res.json({ status: 'running', port: port })
  })

  return new Promise((resolve) => {
    const server = app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`)
      resolve(server)
    })
  })
}

module.exports = { startServer }
