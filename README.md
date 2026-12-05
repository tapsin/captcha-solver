# CAPTCHA Solver API

Resim tabanlı CAPTCHA'ları (metin, sayı, şekil) otomatik olarak çözen Node.js API sunucusu.

## 🚀 Hızlı Başlangıç

```bash
npm install
npm start
```

Server `http://localhost:3000` üzerinde çalışır.

## 📡 API Endpoints

### 1. POST `/solve` - Dosya Yükle
CAPTCHA resmini dosya olarak gönder.

```bash
curl -X POST -F "captcha=@captcha.png" http://localhost:3000/solve
```

**Response:**
```json
{
  "success": true,
  "solution": "ABC123",
  "confidence": "92.45",
  "text": "ABC123",
  "timestamp": "2026-12-05T21:10:00.000Z"
}
```

### 2. POST `/solve-url` - URL'den İndir
CAPTCHA resminin URL'sini gönder.

```bash
curl -X POST http://localhost:3000/solve-url \
  -H "Content-Type: application/json" \
  -d '{"imageUrl": "https://example.com/captcha.png"}'
```

### 3. GET `/health` - Durum Kontrolü
Sunucunun çalışıp çalışmadığını kontrol et.

```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "status": "running",
  "port": 3000
}
```

## 🔧 Nasıl Çalışır

1. **Resim Alınır** - File upload veya URL'den
2. **Ön İşlem** - Grayscale, threshold, sharpen
3. **OCR** - Tesseract.js ile text tanıma
4. **Temizleme** - Sadece A-Z, 0-9 bırak
5. **Sonuç Dön** - JSON response

## 📋 Desteklenen Format

- **Input**: PNG, JPG, GIF, BMP
- **Output**: JSON
- **OCR Language**: English (İngilizce)

## ⚙️ Konfigürasyon

`server.js` içinde değiştir:

```javascript
const PORT = 3000  // Port numarası
```

## 🧪 Test

```bash
npm run dev
# Başka terminalden:
bash test.sh
```

## 💻 Node.js Versiyonu

- Node.js 16+
- npm 7+

## 📦 Dependencies

- `express` - Web framework
- `multer` - File upload
- `tesseract.js` - OCR engine
- `sharp` - Image processing
- `cors` - Cross-origin requests

## 🔒 Güvenlik

- File size limiti: 10MB
- CORS enabled
- Input validation

## 🐛 Troubleshooting

**Tesseract.js yüklenmiyorsa:**
```bash
npm install --no-optional
```

**Port zaten kullanılıyorsa:**
```bash
PORT=3001 npm start
```

## 🎯 Kullanım Örnekleri

### Python
```python
import requests

files = {'captcha': open('captcha.png', 'rb')}
response = requests.post('http://localhost:3000/solve', files=files)
print(response.json()['solution'])
```

### JavaScript
```javascript
const formData = new FormData()
formData.append('captcha', fileInput.files[0])

const response = await fetch('http://localhost:3000/solve', {
  method: 'POST',
  body: formData
})
const result = await response.json()
console.log(result.solution)
```

### cURL
```bash
curl -X POST -F "captcha=@image.png" http://localhost:3000/solve | jq .
```

## 📊 Başarı Oranı

- **Basit CAPTCHA** (net metin): 85-95%
- **Orta CAPTCHA** (gürültüsü): 70-85%
- **Zor CAPTCHA** (distorted): 50-70%
- **reCAPTCHA**: Desteklenmiyor

## 🚫 Sınırlamalar

- Sadece **metin tabanlı** CAPTCHA'ları çözer
- reCAPTCHA v2/v3 desteklenmez (browser automation gereklidir)
- Çok yüksek kaliteli görüntülerde hata olabilir

## 💝 Destekle / Support

Eğer bu proje sana yararlı olduysa, lütfen destekle:

- **Bağış**: [nowpayments.io/donation/tapsin](https://nowpayments.io/donation/tapsin)
- **GitHub Sponsor**: [Sponsor olmak için tıkla](https://github.com/sponsors/tapsin)
- **Ko-fi**: [Ko-fi.com/tapsin](https://ko-fi.com/tapsin)
- ⭐ **GitHub'da yıldız ver** — Gratis ve yardımcı! 

---

## 📝 License

MIT License — [LICENSE](LICENSE) dosyasını oku

---

## 👨‍💻 Yazar

**Sercan Tapşin** ([@tapsin](https://github.com/tapsin))

---

## 🙏 Teşekkürler

- [Tesseract.js](https://github.com/naptha/tesseract.js) — OCR engine
- [Sharp](https://sharp.pixelplumbing.com/) — Image processing
- [Express.js](https://expressjs.com/) — Web framework

---

**Version**: 1.0.0  
**Updated**: 2026-12-05  
**Repository**: [captcha-solver](https://github.com/tapsin/captcha-solver)

---

Made with ❤️ by Sercan Tapşin
