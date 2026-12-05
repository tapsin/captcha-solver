# CAPTCHA Solver — Windows Desktop App

Basit, güzel arayüzü olan Windows uygulaması. Hiç kurulum gerektirmez, bir tıkla çalışır.

## 🚀 Hızlı Başlangıç

### 1. Programı Çalıştır

İki seçenek var:

**A) Kurulumlu Versiyon (Önerilir)**
- `CAPTCHA Solver Setup 1.0.0.exe` çift tıkla
- Next → Next → Finish
- Masaüstüne kısayol oluşur
- Başlat menüsünden çalıştırabilirsin

**B) Portable Versiyon (Hiç kurulum yok)**
- `CAPTCHA Solver 1.0.0.exe` çift tıkla
- Direkt çalışır
- Herhangi bir yere taşıyabilirsin

### 2. Programda

```
┌─────────────────────────────────────────────────────┐
│ ⚙️ CAPTCHA Solver              [Port Control Area]  │
│                                                     │
│ 🔴 Offline                   Port: [3000] [START]   │
│ Not running                                [STOP]   │
│                                                     │
│ ℹ️ How to Use:                                      │
│ • Select a port                                     │
│ • Click START                                       │
│ • Send CAPTCHA to API                               │
│ • Get solution instantly                            │
│                                                     │
│ ⚠️ First run is slower (Tesseract init)             │
│                                                     │
│                    [API Docs on Right]              │
└─────────────────────────────────────────────────────┘
```

### 3. Port Seç ve START

1. Port yazı kutusunda port numarası (default: 3000)
2. **START** butonuna tıkla
3. İçindeki badge yeşile döner: **🟢 Online**
4. URL gösterilir: `http://localhost:3000`

## 📡 API Kullan

Server çalışırken, dış programlardan erişim:

### Python Örneği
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
console.log((await response.json()).solution)
```

### cURL / Bash
```bash
curl -X POST -F "captcha=@image.png" http://localhost:3000/solve
```

## 🎯 Endpoints

Program sağında dokümantasyon var. Hızlı özet:

| Endpoint | Metod | İşlev |
|----------|-------|-------|
| `/solve` | POST | Resim dosyası yükle |
| `/solve-url` | POST | URL'den çöz |
| `/health` | GET | Durum kontrolü |

## ⚙️ Port Değiştir

Eğer 3000 portu kullanılıyorsa:
- Port kutusuna **3001** yaz
- START'a tıkla
- Yeni port üzerinde çalışır

## 🔒 Güvenlik

✅ Sadece local (127.0.0.1) erişim  
✅ Internet'e açık değil  
✅ Veriler kaydedilmez  
✅ Offline çalışır  

## 📊 Başarı Oranı

| Tür | Oran |
|-----|------|
| Basit metin | 85-95% |
| Orta gürültü | 70-85% |
| Yüksek gürültü | 50-70% |

## ⏱️ Hız

- İlk çalıştırma: 10-20 saniye (Tesseract yükleniyor)
- Sonraki: <1 saniye/CAPTCHA

## 🐛 Sorunlar

**Problem**: Çalışmıyor
- Windows Defender/Antivirus izin ver
- Bilgisayarı restart et
- Portable versionu dene

**Problem**: "Port zaten kullanılıyor"
- Farklı port seç (örn: 3001)

**Problem**: Çok yavaş
- CPU yoğun (ilk kullanım)
- Tesseract.js download'ı
- Ağ hızı yavaşsa ilk açılış 10sn alabilir

**Problem**: CAPTCHA yanlış okuyor
- CAPTCHA kalitesini kontrol et
- OCR < 50% güven varsa manuel çöz

## 📦 Dosyalar

```
dist/
├── CAPTCHA Solver Setup 1.0.0.exe    (Installer)
├── CAPTCHA Solver 1.0.0.exe          (Portable - EN BASIT)
└── CAPTCHA Solver Setup 1.0.0.exe.blockmap
```

## 🎓 Örnekler

### Örnek 1: Selenium + Captcha Solver

```python
from selenium import webdriver
import requests

driver = webdriver.Chrome()
driver.get("https://example.com")

# CAPTCHA ekran görüntüsü al
captcha = driver.find_element("id", "captcha-image")
captcha.screenshot("temp.png")

# API'ye gönder
files = {'captcha': open('temp.png', 'rb')}
response = requests.post('http://localhost:3000/solve', files=files)
solution = response.json()['solution']

# Doldur
driver.find_element("id", "captcha-answer").send_keys(solution)
```

### Örnek 2: Automation Script

```bash
#!/bin/bash

# Klasördeki tüm resimleri çöz
for img in captchas/*.png; do
  curl -s -X POST -F "captcha=@$img" \
    http://localhost:3000/solve | jq '.solution'
done
```

## 🎯 Ne Çözer?

✅ Basit metin CAPTCHA  
✅ Sayı tabanlı CAPTCHA  
✅ Alfanumerik CAPTCHA  
✅ Gürültülü CAPTCHA (sınırı var)  

❌ reCAPTCHA v2/v3  
❌ Slider CAPTCHA  
❌ Puzzle CAPTCHA  
❌ Checkbox CAPTCHA  

## 💡 İpuçları

1. **Hız için**: Basit CAPTCHA'lar en hızlı (<100ms)
2. **Güvenilirlik**: Kaliteli resimler = daha doğru sonuç
3. **Batch işlem**: 100+ CAPTCHA varsa Python loop'u kullan
4. **Testing**: `/health` endpoint'ini test et ilk olarak

## 📞 Destek

- Sağ panel → API Documentation
- README.md dosyası → Teknik detaylar
- USAGE.md → Türkçe örnekler

## 🔄 Güncellemeler

v1.0.0
- ✅ Desktop UI (Electron)
- ✅ Embedded Express API
- ✅ Port seçimi
- ✅ One-click start/stop
- ✅ API docs in-app

---

**Version**: 1.0.0  
**OS**: Windows 10/11  
**RAM**: 512 MB minimum  
**Disk**: 200 MB (Tesseract)  

Keyif al! 🚀
