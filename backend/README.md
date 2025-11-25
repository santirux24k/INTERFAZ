# Backend - Node.js + Express + MongoDB

## 📊 Descripción

Backend del Sistema de Autenticación Educativa (SAE) construido con Node.js, Express y MongoDB.

---

## 📦 Dependencias

### Producción

```json
{
  "express": "^4.18.2",           // Framework web
  "mongoose": "^8.0.3",           // ODM para MongoDB
  "dotenv": "^16.3.1",            // Variables de entorno
  "cors": "^2.8.5",               // Middleware CORS
  "bcryptjs": "^2.4.3",           // Encriptación de contraseñas
  "jsonwebtoken": "^9.0.2",      // JWT para autenticación
  "express-validator": "^7.0.1",  // Validación de datos
  "uuid": "^9.0.1"                // Generación de IDs únicos
}
```

### Desarrollo

```json
{
  "nodemon": "^3.0.2"            // Auto-reload en desarrollo
}
```

---

## 🚀 Instalación

### 1. Instalar Dependencias

```bash
cd backend
npm install
```

### 2. Configurar Variables de Entorno

Crea o edita el archivo `.env`:

```env
MONGO_URL="mongodb://localhost:27017"
DB_NAME="test_database"
CORS_ORIGINS="*"
SECRET_KEY="your-secret-key-change-in-production-sae-2025"
PORT=8001
```

**Variables:**

- `MONGO_URL` - URL de conexión a MongoDB
  - Local: `mongodb://localhost:27017`
  - Atlas: `mongodb+srv://usuario:password@cluster.mongodb.net/`

- `DB_NAME` - Nombre de la base de datos

- `CORS_ORIGINS` - Orígenes permitidos (separados por comas)
  - Desarrollo: `*` (permite todos)
  - Producción: `https://miapp.com,https://www.miapp.com`

- `SECRET_KEY` - Clave secreta para firmar JWT
  - **IMPORTANTE:** Cambiar en producción por una clave segura y aleatoria

- `PORT` - Puerto del servidor (por defecto: 8001)

### 3. Iniciar MongoDB

**Local:**

```bash
# Mac (Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

**Cloud (MongoDB Atlas):**

1. Crear cuenta en https://www.mongodb.com/cloud/atlas
2. Crear cluster gratuito
3. Añadir tu IP a la whitelist
4. Obtener connection string y actualizar `MONGO_URL` en `.env`

### 4. Iniciar el Servidor

**Modo Desarrollo (con auto-reload):**

```bash
npm run dev
```

**Modo Producción:**

```bash
npm start
```

**Salida esperada:**

```
✅ Connected to MongoDB
🚀 Server running on http://0.0.0.0:8001
📊 Database: test_database
```

---

## 🔑 API Endpoints

### Base URL

```
http://localhost:8001/api
```

### Rutas Públicas (sin autenticación)

#### GET /api/

Mensaje de bienvenida

```bash
curl http://localhost:8001/api/
```

**Respuesta:**
```json
{
  "message": "SAE API - Sistema de Autenticación Educativa"
}
```

---

#### POST /api/auth/register

Registrar nuevo usuario

**Body:**
```json
{
  "username": "usuario123",
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Validaciones:**
- `username`: 3-50 caracteres
- `email`: formato de email válido
- `password`: mínimo 6 caracteres

**Ejemplo:**
```bash
curl -X POST http://localhost:8001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "usuario123",
    "email": "usuario@example.com",
    "password": "password123"
  }'
```

**Respuesta éxito (201):**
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

**Errores:**
- 400: Email ya registrado
- 400: Nombre de usuario ya existe
- 400: Datos de validación incorrectos

---

#### POST /api/auth/login

Iniciar sesión

**Body:**
```json
{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Ejemplo:**
```bash
curl -X POST http://localhost:8001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "usuario@example.com",
    "password": "password123"
  }'
```

**Respuesta éxito (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI1NTBlODQwMC1lMjliLTQxZDQtYTcxNi00NDY2NTU0NDAwMDAiLCJpYXQiOjE2MzI1MDAwMDAsImV4cCI6MTYzMjU4NjQwMH0.xxx",
  "token_type": "bearer",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "usuario123",
    "email": "usuario@example.com",
    "avatar": null
  }
}
```

**Errores:**
- 401: Email o contraseña incorrectos

---

### Rutas Protegidas (requieren autenticación)

Todas estas rutas requieren el header:
```
Authorization: Bearer <access_token>
```

---

#### GET /api/auth/verify

Verificar validez del token

**Ejemplo:**
```bash
curl -X GET http://localhost:8001/api/auth/verify \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Respuesta éxito (200):**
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

**Errores:**
- 401: Token inválido o expirado

---

#### GET /api/auth/profile

Obtener perfil del usuario actual

**Ejemplo:**
```bash
curl -X GET http://localhost:8001/api/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Respuesta:** Igual que `/api/auth/verify`

---

#### PUT /api/auth/profile

Actualizar perfil del usuario

**Body (todos los campos opcionales):**
```json
{
  "username": "nuevo_nombre",
  "email": "nuevo@example.com"
}
```

**Ejemplo:**
```bash
curl -X PUT http://localhost:8001/api/auth/profile \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "username": "nuevo_nombre"
  }'
```

**Respuesta éxito (200):**
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "username": "nuevo_nombre",
  "email": "usuario@example.com",
  "avatar": null,
  "created_at": "2025-11-25T01:15:00.000Z",
  "updated_at": "2025-11-25T01:20:00.000Z"
}
```

**Errores:**
- 400: Nombre de usuario ya existe
- 400: Email ya registrado
- 401: No autenticado

---

#### PUT /api/auth/password

Cambiar contraseña

**Body:**
```json
{
  "current_password": "password123",
  "new_password": "newpassword456"
}
```

**Ejemplo:**
```bash
curl -X PUT http://localhost:8001/api/auth/password \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "current_password": "password123",
    "new_password": "newpassword456"
  }'
```

**Respuesta éxito (200):**
```json
{
  "message": "Password updated successfully"
}
```

**Errores:**
- 400: Contraseña actual incorrecta
- 400: Nueva contraseña inválida (mínimo 6 caracteres)
- 401: No autenticado

---

#### PUT /api/auth/avatar

Actualizar avatar (imagen en base64)

**Body:**
```json
{
  "avatar": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
}
```

**Ejemplo:**
```bash
curl -X PUT http://localhost:8001/api/auth/avatar \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "avatar": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
  }'
```

**Respuesta éxito (200):**
```json
{
  "message": "Avatar updated successfully",
  "avatar": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
}
```

**Errores:**
- 400: Avatar no proporcionado
- 401: No autenticado

---

## 📊 Esquema de Base de Datos

### Colección: users

```javascript
{
  id: String,              // UUID v4 - Identificador único
  username: String,        // Nombre de usuario (3-50 caracteres, único)
  email: String,           // Email (formato válido, único, lowercase)
  password_hash: String,   // Contraseña hasheada con bcrypt
  avatar: String,          // Avatar en base64 (opcional)
  created_at: Date,        // Fecha de creación
  updated_at: Date         // Fecha de última actualización
}
```

---

## 🔒 Seguridad

### Encriptación de Contraseñas

- Se usa `bcryptjs` con 10 rounds de salt
- Las contraseñas nunca se almacenan en texto plano
- Las contraseñas nunca se devuelven en las respuestas de la API

### JWT (JSON Web Tokens)

- Algoritmo: HS256
- Duración: 24 horas
- Payload: `{ sub: user_id }`
- Los tokens se envían en el header `Authorization: Bearer <token>`

### CORS

- Configurado para permitir credenciales
- Orígenes configurables mediante `CORS_ORIGINS` en `.env`

### Validación de Datos

- Se usa `express-validator` para validar todos los inputs
- Validaciones en servidor (nunca confiar solo en el cliente)

---

## 🐛 Solución de Problemas

### Error: Cannot connect to MongoDB

```
MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solución:**

1. Verifica que MongoDB esté corriendo:
   ```bash
   # Verificar estado
   brew services list | grep mongodb  # Mac
   systemctl status mongod            # Linux
   ```

2. Inicia MongoDB:
   ```bash
   brew services start mongodb-community  # Mac
   sudo systemctl start mongod            # Linux
   net start MongoDB                      # Windows
   ```

3. Verifica la URL en `.env`

---

### Error: Port already in use

```
Error: listen EADDRINUSE: address already in use :::8001
```

**Solución:**

```bash
# Mac/Linux
lsof -ti:8001 | xargs kill -9

# Windows
netstat -ano | findstr :8001
taskkill /PID <PID> /F
```

O cambia el puerto en `.env`:
```env
PORT=8002
```

---

### Error: JWT malformed

```
JsonWebTokenError: jwt malformed
```

**Causas comunes:**

1. Token no válido o corrupto
2. Formato incorrecto del header Authorization
3. SECRET_KEY diferente entre generación y verificación

**Solución:**

- Asegúrate de enviar el header correctamente:
  ```
  Authorization: Bearer <token_completo>
  ```

- Verifica que `SECRET_KEY` no haya cambiado

---

### Error: Validation failed

**Solución:**

Revisa los requisitos de validación:

- `username`: 3-50 caracteres
- `email`: formato válido
- `password`: mínimo 6 caracteres

---

## 🛠️ Comandos Útiles

### Logs del servidor

```bash
# Ver logs en tiempo real (si usas supervisor)
tail -f /var/log/supervisor/backend.out.log
tail -f /var/log/supervisor/backend.err.log
```

### MongoDB

```bash
# Conectar al shell de MongoDB
mongosh

# Seleccionar base de datos
use test_database

# Ver usuarios
db.users.find().pretty()

# Eliminar todos los usuarios
db.users.deleteMany({})

# Contar usuarios
db.users.countDocuments()
```

### Node.js

```bash
# Ver versión de Node.js
node --version

# Ver versión de npm
npm --version

# Limpiar caché de npm
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Recursos

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
- [MongoDB Manual](https://www.mongodb.com/docs/manual/)
- [JWT.io](https://jwt.io/)
- [bcrypt Documentation](https://github.com/kelektiv/node.bcrypt.js)

---

## 🚀 Despliegue

### Railway

1. Conecta tu repositorio de GitHub
2. Añade las variables de entorno
3. Railway detectará automáticamente Node.js

### Render

1. Crea un nuevo Web Service
2. Conecta tu repositorio
3. Build Command: `cd backend && npm install`
4. Start Command: `cd backend && npm start`
5. Añade variables de entorno

### Heroku

```bash
heroku create mi-app-backend
heroku config:set MONGO_URL="mongodb+srv://..."
heroku config:set DB_NAME="production_db"
heroku config:set SECRET_KEY="super-secret-key"
heroku config:set CORS_ORIGINS="https://mi-app.com"
git push heroku main
```

---

**¡Desarrollo Exitoso! 🎉**
