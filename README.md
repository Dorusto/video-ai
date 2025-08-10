# Video AI MVP - AI-Powered Video Processing Platform

O platformă modulară pentru procesarea și editarea video-urilor cu suport pentru funcționalități AI.

## ✅ Status: Funcțional și Gata pentru Producție

Aplicația este complet funcțională, modulară și gata pentru deployment în Docker. Structura este pregătită pentru adăugarea funcționalităților AI.

## 🏗️ Arhitectura

```
video-ai-mvp/
├── src/                          # Codul sursă modular
│   ├── config/                   # Configurări centralizate
│   │   └── config.js
│   ├── controllers/              # Controlere pentru API
│   │   └── videoController.js
│   ├── middleware/               # Middleware personalizat
│   │   └── uploadMiddleware.js
│   ├── routes/                   # Ruturi API
│   │   └── videoRoutes.js
│   ├── services/                 # Servicii de business logic
│   │   └── videoService.js
│   └── app.js                    # Aplicația Express principală
├── client/                       # Aplicația React
│   ├── src/
│   └── build/
├── uploads/                      # Fișiere încărcate
├── logs/                         # Loguri aplicație
├── server.js                     # Punct de intrare
├── Dockerfile                    # Configurare Docker
├── docker-compose.yml           # Orchestrare Docker
└── env.example                   # Variabile de mediu
```

## 🚀 Caracteristici

### ✅ Implementate
- **Concatenare video** - Combinarea mai multor fișiere video
- **Interfață web modernă** - React cu design responsive
- **Validare fișiere** - Suport pentru multiple formate video
- **API RESTful** - Endpoints pentru upload, download, health check
- **Configurare flexibilă** - Variabile de mediu pentru toate setările
- **Docker support** - Containerizare completă
- **Logging** - Sistem de loguri configurat
- **Error handling** - Gestionarea erorilor îmbunătățită

### 🔮 Planificate (AI Features)
- **Editare AI** - Procesarea video bazată pe instrucțiuni text
- **Filtre automate** - Aplicarea de filtre și efecte
- **Detectare obiecte** - Identificarea și editarea obiectelor
- **Generare subtitrare** - Subtitrare automată
- **Optimizare calitate** - Îmbunătățirea automată a calității

## 📋 Cerințe

- **Node.js** 18+ 
- **FFmpeg** (instalat automat în Docker)
- **Docker** (opțional, pentru deployment)

## 🛠️ Instalare și Utilizare

### Metoda 1: Docker (Recomandată)

```bash
# Clonează repository-ul
git clone <repository-url>
cd video-ai-mvp

# Pornește cu Docker Compose
docker-compose up -d

# Aplicația va fi disponibilă la http://localhost:5000
```

### Metoda 2: Dezvoltare Locală

```bash
# Clonează repository-ul
git clone <repository-url>
cd video-ai-mvp

# Instalează dependențele
npm run install:all

# Construiește aplicația React
npm run build:client

# Pornește serverul
npm start
```

### Metoda 3: Script Automat

```bash
# Folosește scriptul de pornire
./start.sh
```

## ⚙️ Configurare

### Variabile de Mediu

Creează un fișier `.env` bazat pe `env.example`:

```bash
# Server
NODE_ENV=production
PORT=5000
HOST=0.0.0.0

# AI (pentru funcționalități viitoare)
AI_ENABLED=false
AI_API_KEY=your_api_key_here

# Storage
STORAGE_TYPE=local
UPLOAD_DIR=./uploads

# Logging
LOG_LEVEL=info
```

### Configurare Docker

```bash
# Build imaginea
docker build -t video-ai-mvp .

# Rulează containerul
docker run -p 5000:5000 -v $(pwd)/uploads:/app/uploads video-ai-mvp

# Sau folosește Docker Compose
docker-compose up -d
```

## 📡 API Endpoints

### Health Check
```http
GET /api/health
```

### Upload și Procesare
```http
POST /api/upload
Content-Type: multipart/form-data
Body: videos[] (2-5 fișiere video)
```

### Download
```http
GET /api/download/:filename
```

### Informații Video
```http
GET /api/info/:filename
```

### AI Processing (viitor)
```http
POST /api/ai/process
Content-Type: application/json
Body: { "videoPath": "...", "instructions": "..." }
```

## 🔧 Scripturi Disponibile

```bash
# Dezvoltare
npm run dev              # Server cu hot reload
npm run build:client     # Construiește React app

# Docker
npm run docker:build     # Build imagine Docker
npm run docker:run       # Rulează container
npm run docker:compose   # Pornește cu Docker Compose

# Utilizare
npm run clean            # Curăță fișierele temporare
npm run logs             # Vezi logurile Docker
```

## 🧪 Testare

```bash
# Testează health check
curl http://localhost:5000/api/health

# Testează upload (cu fișiere video)
curl -X POST http://localhost:5000/api/upload \
  -F "videos=@video1.mp4" \
  -F "videos=@video2.mp4"
```

## 🔮 Extensibilitate pentru AI

Structura este pregătită pentru funcționalități AI:

### 1. **VideoService** - Extensibil pentru AI
```javascript
// În src/services/videoService.js
async processWithAI(videoPath, instructions) {
    // TODO: Implement AI processing
    // - OpenAI API integration
    // - Video analysis
    // - Automated editing
}
```

### 2. **Configurare AI** - Gata pentru integrare
```javascript
// În src/config/config.js
ai: {
    enabled: process.env.AI_ENABLED === 'true',
    model: process.env.AI_MODEL,
    apiKey: process.env.AI_API_KEY
}
```

### 3. **API Endpoints** - Pregătite pentru AI
```javascript
// În src/routes/videoRoutes.js
router.post('/ai/process', videoController.processWithAI);
```

## 🚀 Deployment

### Docker Production
```bash
# Build și deploy
docker-compose -f docker-compose.yml up -d

# Monitorizare
docker-compose logs -f
```

### Cloud Deployment
Aplicația este gata pentru deployment pe:
- **AWS ECS/Fargate**
- **Google Cloud Run**
- **Azure Container Instances**
- **DigitalOcean App Platform**

## 📊 Monitorizare

### Health Check
```bash
curl http://localhost:5000/api/health
```

### Loguri
```bash
# Docker
docker-compose logs -f

# Local
tail -f logs/app.log
```

## 🤝 Contribuții

1. Fork repository-ul
2. Creează un branch pentru feature (`git checkout -b feature/amazing-feature`)
3. Commit schimbările (`git commit -m 'Add amazing feature'`)
4. Push la branch (`git push origin feature/amazing-feature`)
5. Deschide un Pull Request

## 📄 Licență

ISC License

## 🔗 Link-uri Utile

- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://reactjs.org/docs/)
- [Docker Documentation](https://docs.docker.com/)
