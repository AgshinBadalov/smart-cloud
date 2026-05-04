# Smart Cloud AI 

Bu proje, AWS S3 ve Amazon Rekognition altyapısını kullanan, yapay zeka destekli akıllı bir dosya depolama uygulamasıdır. Kullanıcılar dosyalarını yükleyebilir, silebilir ve yapay zeka ile görsellerini otomatik etiketleyebilirler.

## Özellikler
- AWS S3 tabanlı güvenli dosya depolama.
- Amazon Rekognition ile otomatik görsel analizi.
- Etiketlere göre akıllı arama ve filtreleme.
- Profesyonel Dashboard arayüzü.

## Kurulum

1. Projeyi klonlayın:
   `git clone <repo-linkiniz>`

2. Paketleri yükleyin:
   `npm install`

3. Proje dizininde `.env.example` dosyasını kopyalayıp adını `.env` yapın:
   `cp .env.example .env` (veya el ile kopyalayın)

4. `.env` dosyasını açıp kendi AWS anahtarlarınızı girin:
   - `VITE_AWS_ACCESS_KEY`
   - `VITE_AWS_SECRET_KEY`
   - `VITE_AWS_REGION`
   - `VITE_AWS_BUCKET_NAME`

5. Projeyi başlatın:
   `npm run dev`