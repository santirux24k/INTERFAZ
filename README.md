# 🎓 Sistema de Autenticación Educativa (SAE)

## 📊 Stack Tecnológico

### Backend
- **Node.js** v18+
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación basada en tokens
- **bcryptjs** - Encriptación de contraseñas

### Frontend
- **React** v19
- **React Router** - Enrutamiento
- **Axios** - Cliente HTTP
- **Tailwind CSS** - Framework de estilos
- **Radix UI** - Componentes accesibles
- **Lucide React** - Iconos

---

## 🚀 Inicio Rápido

### Prerequisitos

1. **Node.js** (v18 o superior) - [Descargar](https://nodejs.org/)
2. **MongoDB** - [Descargar](https://www.mongodb.com/try/download/community) o usar [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
3. **npm** o **yarn** (viene con Node.js)

### Instalación

#### 1. Backend

```bash
# Navegar a la carpeta del backend
cd backend

# Instalar dependencias
npm install

# Iniciar el servidor
npm start

# O en modo desarrollo con auto-reload:
npm run dev
```

El backend estará disponible en: `http://localhost:8001`

#### 2. Frontend

```bash
# Navegar a la carpeta del frontend (en una nueva terminal)
cd frontend

# Instalar dependencias
npm install
# O con yarn:
yarn install

# Iniciar la aplicación
npm start
# O con yarn:
yarn start
```

El frontend estará disponible en: `http://localhost:3000`

---

## 📝 Configuración

### Backend (.env)

Archivo: `/backend/.env`

```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
SECRET_KEY="your-secret-key-change-in-production-sae-2025"
PORT=8001
```

### Frontend (.env)

Archivo: `/frontend/.env`

```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

---

## 🔑 API Endpoints

### Autenticación

| Método | Endpoint | Descripción | Requiere Auth |
|--------|----------|-------------|---------------|
| GET | `/api/` | Mensaje de bienvenida | No |
| POST | `/api/auth/register` | Registrar usuario | No |
| POST | `/api/auth/login` | Iniciar sesión | No |
| GET | `/api/auth/verify` | Verificar token | Sí |
| GET | `/api/auth/profile` | Obtener perfil | Sí |
| PUT | `/api/auth/profile` | Actualizar perfil | Sí |
| PUT | `/api/auth/password` | Cambiar contraseña | Sí |
| PUT | `/api/auth/avatar` | Actualizar avatar | Sí |

### Ejemplos de Uso

#### Registro de Usuario

```bash
curl -X POST http://localhost:8001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "usuario123",
    "email": "usuario@example.com",
    "password": "password123"
  }'
```

**Respuesta:**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "usuario123",
  "email": "usuario@example.com",
  "avatar": null,
  "created_at": "2025-11-25T01:15:00.000Z",
  "updated_at": "2025-11-25T01:15:00.000Z"
}
```

#### Inicio de Sesión

```bash
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "password123"
  }'
```

**Respuesta:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "usuario123",
    "email": "usuario@example.com",
    "avatar": null
  }
}
```

#### Obtener Perfil (con autenticación)

```bash
curl -X GET http://localhost:8001/api/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 📁 Estructura del Proyecto

```
/app/
├── backend/                      # Backend Node.js + Express
│   ├── server.js                # Servidor principal y rutas
│   ├── package.json             # Dependencias Node.js
│   ├── .env                     # Variables de entorno
│   └── node_modules/            # Módulos instalados
│
├── frontend/                     # Frontend React
│   ├── src/
│   │   ├── App.js              # Componente principal
│   │   ├── index.js            # Punto de entrada
│   │   ├── pages/              # Páginas de la aplicación
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── Dashboard.js
│   │   │   └── ProfilePage.js
│   │   └── components/         # Componentes reutilizables
│   ├── package.json            # Dependencias React
│   ├── .env                    # Variables de entorno
│   └── node_modules/           # Módulos instalados
│
├── INSTALACION_MANUAL.md       # Guía de instalación detallada
└── README.md                   # Este archivo
```

---

## 🐛 Solución de Problemas

### Backend no se conecta a MongoDB

**Problema:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solución:**
1. Verifica que MongoDB esté corriendo:
   ```bash
   # Mac (con Homebrew)
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   
   # Windows
   net start MongoDB
   ```

2. Si usas MongoDB Atlas, verifica tu connection string en `.env`

### Puerto 8001 ya en uso

**Solución:**
```bash
# Mac/Linux
lsof -ti:8001 | xargs kill -9

# Windows
netstat -ano | findstr :8001
taskkill /PID <PID> /F
```

O cambia el puerto en `/backend/.env`:
```env
PORT=8002
```

### Errores de CORS

**Problema:** `Access to XMLHttpRequest blocked by CORS policy`

**Solución:**
Verifica que el backend tenga CORS habilitado (ya está configurado) y que la URL del frontend esté correcta en `.env`

### Dependencias desactualizadas

```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json yarn.lock
npm install
```

---

## 🛠️ Desarrollo

### Comandos Útiles

#### Backend

```bash
# Modo desarrollo con auto-reload
npm run dev

# Modo producción
npm start

# Ver logs en tiempo real
tail -f /var/log/supervisor/backend.out.log
```

#### Frontend

```bash
# Iniciar servidor de desarrollo
npm start

# Crear build de producción
npm run build

# Ejecutar tests
npm test
```

### Variables de Entorno

#### Backend

- `MONGO_URL` - URL de conexión a MongoDB
- `DB_NAME` - Nombre de la base de datos
- `SECRET_KEY` - Clave secreta para JWT (cambiar en producción)
- `CORS_ORIGINS` - Orígenes permitidos para CORS
- `PORT` - Puerto del servidor (por defecto: 8001)

#### Frontend

- `REACT_APP_BACKEND_URL` - URL del backend

---

## 📚 Recursos Adicionales

### Documentación Oficial

- [Node.js](https://nodejs.org/docs/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/docs/)
- [React](https://react.dev/)
- [JWT](https://jwt.io/introduction)

### Tutoriales

- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Mongoose Getting Started](https://mongoosejs.com/docs/index.html)
- [React Tutorial](https://react.dev/learn)
- [JWT Authentication](https://jwt.io/introduction)

---

## 🚀 Despliegue

### Backend

Puedes desplegar el backend en:

- **Railway** - https://railway.app/
- **Render** - https://render.com/
- **Heroku** - https://www.heroku.com/
- **DigitalOcean** - https://www.digitalocean.com/

### Frontend

Puedes desplegar el frontend en:

- **Vercel** - https://vercel.com/
- **Netlify** - https://www.netlify.com/
- **GitHub Pages** - https://pages.github.com/

### Base de Datos

Para producción, usa:

- **MongoDB Atlas** - https://www.mongodb.com/cloud/atlas (Gratis hasta 512MB)

---

## 👥 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Licencia

MIT License - sienta libre de usar este proyecto como desees.

---

## 📞 Contacto

Para preguntas o soporte, por favor abre un issue en el repositorio.

---

**¡Feliz Desarrollo! 🎉**
