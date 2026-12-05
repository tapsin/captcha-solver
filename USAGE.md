# CAPTCHA Solver API — Kullanım Kılavuzu

## 🎯 Nedir?

Resim tabanlı CAPTCHA'ları (metin, sayı, şekil) **otomatik olarak çözen** API sunucusu.

## ⚡ Hızlı Başlangıç

### Windows (Masa Üstünde Çalıştır)

1. **Klasörü Aç**: `captcha-solver/`
2. **`start.bat` çift tıkla**
3. **Server başlarsa**: 
   ```
   🔧 CAPTCHA Solver API running on http://localhost:3000
   ```

### macOS / Linux

```bash
npm start
```

---

## 📡 Kullanım

### Yöntemi 1: Resim Dosyası Gönder

```bash
curl -X POST -F "captcha=@image.png" http://localhost:3000/solve
```

**Cevap:**
```json
{
  "success": true,
  "solution": "ABC123",
  "confidence": "92.45",
  "text": "ABC123",
  "timestamp": "2026-12-05T21:10:00.000Z"
}
```

### Yöntemi 2: URL'den İndir

```bash
curl -X POST http://localhost:3000/solve-url \
  -H "Content-Type: application/json" \
  -d '{"imageUrl": "https://example.com/captcha.png"}'
```

### Yöntemi 3: Python'dan

```python
import requests

files = {'captcha': open('captcha.png', 'rb')}
response = requests.post('http://localhost:3000/solve', files=files)
result = response.json()

print(f"Çözüm: {result['solution']}")
print(f"Güven: {result['confidence']}%")
```

### Yöntemi 4: JavaScript'ten

```javascript
const formData = new FormData()
formData.append('captcha', fileInput.files[0])

const response = await fetch('http://localhost:3000/solve', {
  method: 'POST',
  body: formData
})

const result = await response.json()
console.log(`Çözüm: ${result.solution}`)
```

---

## 🎓 Örnekler

### Örnek 1: Form Doldurma

```python
import requests
from selenium import webdriver

driver = webdriver.Chrome()
driver.get("https://example.com/login")

# CAPTCHA resmini indir
img = driver.find_element("id", "captcha-image")
img.screenshot("captcha.png")

# API'ye gönder
files = {'captcha': open('captcha.png', 'rb')}
response = requests.post('http://localhost:3000/solve', files=files)
solution = response.json()['solution']

# Formu doldur
input_field = driver.find_element("id", "captcha-input")
input_field.send_keys(solution)
```

### Örnek 2: Batch İşlem

```bash
#!/bin/bash

for image in *.png; do
  echo "Processing $image..."
  curl -s -X POST -F "captcha=@$image" \
    http://localhost:3000/solve | jq '.solution'
done
```

### Örnek 3: Web App

```html
<input type="file" id="captcha-input">
<button onclick="solveCaptcha()">Çöz</button>
<p id="result"></p>

<script>
async function solveCaptcha() {
  const file = document.getElementById('captcha-input').files[0]
  const formData = new FormData()
  formData.append('captcha', file)
  
  const response = await fetch('http://localhost:3000/solve', {
    method: 'POST',
    body: formData
  })
  
  const result = await response.json()
  document.getElementById('result').textContent = `Çözüm: ${result.solution}`
}
</script>
```

---

## 📊 Başarı Oranı

| CAPTCHA Türü | Başarı Oranı |
|---|---|
| Basit metin | 85-95% |
| Orta gürültü | 70-85% |
| Yüksek gürültü | 50-70% |
| Distorted | 30-50% |

---

## ⚙️ Port Değiştir

Eğer 3000 portu kullanılıyorsa:

**Windows:**
```batch
set PORT=3001
npm start
```

**Linux/macOS:**
```bash
PORT=3001 npm start
```

---

## 🔒 Güvenlik Notu

⚠️ **API'yi internete açma!** Sadece localhost'da çalıştır.

Eğer uzaktan erişim lazımsa:
1. Firewall kuralı ekle
2. Şifre/token auth ekle
3. Rate limiting ekle

---

## 🐛 Sorunlar

**Problem**: "Port zaten kullanılıyor"
```bash
# Başka portu dene
PORT=3001 npm start
```

**Problem**: "Tesseract.js yüklenmedi"
```bash
npm install --no-optional
```

**Problem**: "OCR yanlış okuyor"
- CAPTCHA resim kalitesini kontrol et
- Keskinlik artır (Sharp preprocessor)
- Daha çok örnek ver

---

## 📦 Dosya Yapısı

```
captcha-solver/
├── server.js           # API server
├── package.json        # Dependencies
├── README.md          # Teknik dokümantasyon
├── USAGE.md           # Bu dosya
├── start.bat          # Windows batch
├── test.sh            # Test script
└── node_modules/      # Kütüphaneler
```

---

## 🚀 İleri Kullanım

### Özel OCR Dili

`server.js` içinde:
```javascript
const result = await worker.recognize(processedImage, 'tur')  // Türkçe
```

### Confidence Threshold

```javascript
if (parseFloat(result.data.confidence) < 70) {
  // Düşük güven, manual çöz
}
```

### Custom Preprocessing

```javascript
const processed = await sharp(imageBuffer)
  .grayscale()
  .threshold(100)  // İşi değiştir
  .dilate()        // Kalınlaştır
  .toBuffer()
```

---

## 📞 Destek

- **Port**: localhost:3000
- **Health Check**: `GET http://localhost:3000/health`
- **API Docs**: Bu dosya + README.md

---

**Version**: 1.0.0
**Updated**: 2026-12-05
