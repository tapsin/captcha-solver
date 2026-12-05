#!/bin/bash

echo "🧪 CAPTCHA Solver API Test"
echo "=========================="
echo ""

echo "1️⃣  Health Check:"
curl -s http://localhost:3000/health | jq .
echo ""

echo "2️⃣  Upload Test Image:"
echo "Create a simple test image with text..."

# Python kullanarak test imajı oluştur
python3 << 'PYTHON'
from PIL import Image, ImageDraw, ImageFont
import os

img = Image.new('RGB', (200, 60), color='white')
draw = ImageDraw.Draw(img)
draw.text((10, 10), 'TEST123', fill='black')
img.save('test_captcha.png')
print("✅ Test image created: test_captcha.png")
PYTHON

echo ""
echo "3️⃣  Send Image to Solver:"
curl -X POST -F "captcha=@test_captcha.png" http://localhost:3000/solve | jq .
echo ""
