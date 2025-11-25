# 📦 Guía de Instalación Manual en Visual Studio Code

## Sistema de Autenticación Educativa (SAE)

### Backend: Node.js + Express + MongoDB
### Frontend: React

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### 1. **Node.js** (versión 18 o superior)
   - **Descargar:** https://nodejs.org/
   - **Verificar instalación:**
     ```bash
     node --version
     npm --version
     ```
   - Deberías ver algo como: `v18.x.x` o superior

### 2. **MongoDB** (versión 6.0 o superior)
   - **Opción A - MongoDB Community Edition (Local):**
     - Windows: https://www.mongodb.com/try/download/community
     - Mac: `brew install mongodb-community`
     - Linux: https://docs.mongodb.com/manual/administration/install-on-linux/
   
   - **Opción B - MongoDB Atlas (Cloud - Gratis):**
     - Crear cuenta en: https://www.mongodb.com/cloud/atlas
     - Crear cluster gratuito
     - Obtener connection string
   
   - **Verificar MongoDB (si es local):**
     ```bash
     mongod --version
     ```

### 3. **Visual Studio Code**
   - **Descargar:** https://code.visualstudio.com/

### 4. **Git** (opcional pero recomendado)
   - **Descargar:** https://git-scm.com/

---

## 🚀 Pasos de Instalación

### Paso 1: Abrir el Proyecto en VS Code

1. Abre Visual Studio Code
2. Selecciona `File` → `Open Folder`
3. Navega hasta la carpeta del proyecto `/app`
4. Haz clic en `Select Folder`

### Paso 2: Abrir la Terminal Integrada

- **Windows/Linux:** `Ctrl + ñ` o `Ctrl + '`
- **Mac:** `Cmd + ñ` o `Cmd + '`
- O ve a: `Terminal` → `New Terminal`

---

## 🔧 Configuración del Backend

### Paso 3: Instalar Dependencias del Backend

```bash
# Navegar a la carpeta del backend
cd backend

# Instalar todas las dependencias
npm install
```

**Dependencias que se instalarán:**
- `express` - Framework web para Node.js
- `mongoose` - ODM para MongoDB
- `dotenv` - Manejo de variables de entorno
- `cors` - Middleware para Cross-Origin Resource Sharing
- `bcryptjs` - Encriptación de contraseñas
- `jsonwebtoken` - Generación y verificación de tokens JWT
- `express-validator` - Validación de datos de entrada
- `uuid` - Generación de identificadores únicos
- `nodemon` - Auto-restart del servidor en desarrollo (dev dependency)

### Paso 4: Configurar Variables de Entorno

El archivo `.env` ya está configurado en `/app/backend/.env`:

```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
SECRET_KEY="your-secret-key-change-in-production-sae-2025"
PORT=8001
```

**Si usas MongoDB Atlas (cloud):**
1. Reemplaza `MONGO_URL` con tu connection string:
   ```env
   MONGO_URL="mongodb+srv://usuario:password@cluster.mongodb.net/"
   ```

**Para producción:**
- Cambia `SECRET_KEY` por una clave segura y aleatoria
- Ajusta `CORS_ORIGINS` a los dominios permitidos

### Paso 5: Iniciar MongoDB (si es local)

**Windows:**
```bash
# Abrir nueva terminal y ejecutar:
net start MongoDB
```

**Mac/Linux:**
```bash
# Abrir nueva terminal y ejecutar:
mongod
# O si usas Homebrew (Mac):
brew services start mongodb-community
```

### Paso 6: Iniciar el Backend

```bash
# Desde la carpeta /app/backend
npm start

# O para modo desarrollo con auto-reload:
npm run dev
```

**Deberías ver:**
```
✅ Connected to MongoDB
🚀 Server running on http://0.0.0.0:8001
📊 Database: test_database
```

---

## 🎨 Configuración del Frontend

### Paso 7: Instalar Dependencias del Frontend

Abre una **nueva terminal** en VS Code:

```bash
# Navegar a la carpeta del frontend
cd frontend

# Instalar todas las dependencias
npm install
# O si prefieres usar yarn:
yarn install
```

**Principales dependencias del frontend:**
- `react` - Biblioteca de UI
- `react-router-dom` - Enrutamiento
- `axios` - Cliente HTTP para llamadas a la API
- `tailwindcss` - Framework de CSS
- `@radix-ui/*` - Componentes de UI accesibles
- `lucide-react` - Iconos
- Y muchas más...

### Paso 8: Verificar Configuración del Frontend

El archivo `.env` en `/app/frontend/.env` debe apuntar al backend:

```env
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Nota:** Si desplegaste el backend en otro puerto o servidor, ajusta esta URL.

### Paso 9: Iniciar el Frontend

```bash
# Desde la carpeta /app/frontend
npm start
# O con yarn:
yarn start
```

**El navegador se abrirá automáticamente en:**
```
http://localhost:3000
```

---

## ✅ Verificación de la Instalación

### Backend (API)

Abre tu navegador o usa una herramienta como Postman/Thunder Client:

1. **Verificar que el servidor esté corriendo:**
   ```
   GET http://localhost:8001/api/
   ```
   **Respuesta esperada:**
   ```json
   {
     "message": "SAE API - Sistema de Autenticación Educativa"
   }
   ```

### Frontend (React)

1. Abre `http://localhost:3000` en tu navegador
2. Deberías ver la interfaz de usuario cargada correctamente

---

## 🐛 Solución de Problemas Comunes

### Error: "Cannot connect to MongoDB"

**Solución:**
- Verifica que MongoDB esté corriendo: `mongod --version`
- Si usas MongoDB local, inicia el servicio: `mongod`
- Si usas MongoDB Atlas, verifica tu connection string y que tu IP esté en la whitelist

### Error: "Port 8001 already in use"

**Solución:**
- Cambia el puerto en `/app/backend/.env`:
  ```env
  PORT=8002
  ```
- O mata el proceso que usa el puerto:
  ```bash
  # Windows
  netstat -ano | findstr :8001
  taskkill /PID <PID> /F
  
  # Mac/Linux
  lsof -ti:8001 | xargs kill -9
  ```

### Error: "npm: command not found"

**Solución:**
- Reinstala Node.js desde https://nodejs.org/
- Reinicia VS Code después de la instalación

### Error: "Module not found"

**Solución:**
```bash
# Elimina node_modules y reinstala
rm -rf node_modules
npm install
```

### Frontend no se conecta al Backend

**Solución:**
- Verifica que ambos servidores estén corriendo
- Revisa que `REACT_APP_BACKEND_URL` en `/app/frontend/.env` sea correcta
- Asegúrate de que CORS esté habilitado en el backend (ya está configurado)

---

## 📁 Estructura del Proyecto

```
/app/
├── backend/                 # Backend Node.js + Express
│   ├── server.js           # Servidor principal
│   ├── package.json        # Dependencias del backend
│   └── .env                # Variables de entorno
│
├── frontend/               # Frontend React
│   ├── src/
│   │   ├── App.js         # Componente principal
│   │   ├── index.js       # Punto de entrada
│   │   ├── pages/         # Páginas de la aplicación
│   │   └── components/    # Componentes reutilizables
│   ├── package.json       # Dependencias del frontend
│   └── .env               # Variables de entorno
│
└── INSTALACION_MANUAL.md  # Este archivo
```

---

## 🔑 Endpoints de la API

### Autenticación

| Método | Endpoint | Descripción | Auth |
|--------|----------|-------------|------|
| GET | `/api/` | Mensaje de bienvenida | No |
| POST | `/api/auth/register` | Registrar nuevo usuario | No |
| POST | `/api/auth/login` | Iniciar sesión | No |
| GET | `/api/auth/verify` | Verificar token | Sí |
| GET | `/api/auth/profile` | Obtener perfil | Sí |
| PUT | `/api/auth/profile` | Actualizar perfil | Sí |
| PUT | `/api/auth/password` | Cambiar contraseña | Sí |
| PUT | `/api/auth/avatar` | Actualizar avatar | Sí |

### Ejemplo de Registro

```bash
curl -X POST http://localhost:8001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "usuario123",
    "email": "usuario@example.com",
    "password": "password123"
  }'
```

### Ejemplo de Login

```bash
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "password123"
  }'
```

---

## 🛠️ Comandos Útiles

### Backend

```bash
# Iniciar en modo desarrollo (con auto-reload)
npm run dev

# Iniciar en modo producción
npm start

# Ver logs de MongoDB (si es local)
tail -f /usr/local/var/log/mongodb/mongo.log  # Mac
tail -f /var/log/mongodb/mongod.log           # Linux
```

### Frontend

```bash
# Iniciar servidor de desarrollo
npm start

# Crear build de producción
npm run build

# Ejecutar tests
npm test
```

---

## 📚 Recursos Adicionales

- **Express.js:** https://expressjs.com/
- **Mongoose:** https://mongoosejs.com/
- **React:** https://react.dev/
- **MongoDB:** https://www.mongodb.com/docs/
- **JWT:** https://jwt.io/
- **Node.js:** https://nodejs.org/docs/

---

## 💡 Consejos para VS Code

### Extensiones Recomendadas:

1. **ES7+ React/Redux/React-Native snippets** - Snippets para React
2. **ESLint** - Linting de código JavaScript
3. **Prettier** - Formateo de código
4. **MongoDB for VS Code** - Cliente MongoDB integrado
5. **Thunder Client** - Cliente REST para probar APIs
6. **GitLens** - Herramientas avanzadas de Git
7. **Auto Rename Tag** - Renombra tags HTML/JSX automáticamente
8. **Path Intellisense** - Autocompletado de rutas de archivos

### Configuración de Terminales Múltiples:

1. Abre la primera terminal: `Ctrl + Shift + ñ`
2. Haz clic en el icono `+` para abrir más terminales
3. Usa una terminal para el backend y otra para el frontend
4. Puedes dividir terminales con el icono de división

---

## 🎯 Próximos Pasos

1. **Prueba la aplicación** - Registra un usuario y prueba todas las funcionalidades
2. **Explora el código** - Familiarízate con la estructura del proyecto
3. **Personaliza** - Modifica estilos, agrega nuevas funcionalidades
4. **Despliega** - Sube tu aplicación a servicios como Heroku, Vercel, o Railway

---

## 📞 Soporte

Si encuentras algún problema:

1. Revisa la sección de "Solución de Problemas"
2. Verifica que todas las dependencias estén instaladas correctamente
3. Asegúrate de que MongoDB esté corriendo
4. Revisa los logs en las terminales para identificar errores específicos

---

**¡Feliz Desarrollo! 🚀**
