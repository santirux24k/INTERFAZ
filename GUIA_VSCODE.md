# 💻 Guía Completa para Visual Studio Code

## Sistema de Autenticación Educativa (SAE)

---

## 📋 Índice

1. [Requisitos Previos](#requisitos-previos)
2. [Instalación Paso a Paso](#instalación-paso-a-paso)
3. [Configuración de VS Code](#configuración-de-vs-code)
4. [Ejecutar el Proyecto](#ejecutar-el-proyecto)
5. [Depuración](#depuración)
6. [Atajos de Teclado](#atajos-de-teclado)
7. [Solución de Problemas](#solución-de-problemas)

---

## 🎯 Requisitos Previos

### 1. Instalar Node.js

**Windows:**
1. Descargar desde: https://nodejs.org/ (versión LTS recomendada)
2. Ejecutar el instalador
3. Seguir las instrucciones (dejar opciones por defecto)
4. Verificar instalación abriendo PowerShell o CMD:
   ```powershell
   node --version
   npm --version
   ```

**Mac:**
```bash
# Opción 1: Descarga desde https://nodejs.org/
# Opción 2: Usando Homebrew (recomendado)
brew install node

# Verificar instalación
node --version
npm --version
```

**Linux (Ubuntu/Debian):**
```bash
# Instalar Node.js v18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verificar instalación
node --version
npm --version
```

### 2. Instalar MongoDB

**Windows:**
1. Descargar desde: https://www.mongodb.com/try/download/community
2. Ejecutar el instalador
3. Seleccionar "Complete" installation
4. Marcar "Install MongoDB as a Service"
5. Verificar que el servicio esté corriendo:
   ```powershell
   net start MongoDB
   ```

**Mac:**
```bash
# Instalar con Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Iniciar MongoDB
brew services start mongodb-community

# Verificar que esté corriendo
brew services list | grep mongodb
```

**Linux (Ubuntu/Debian):**
```bash
# Importar la clave pública de MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Añadir el repositorio
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Instalar MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Iniciar MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verificar estado
sudo systemctl status mongod
```

**Alternativa: MongoDB Atlas (Cloud - Gratis)**

Si prefieres no instalar MongoDB localmente:

1. Crear cuenta en: https://www.mongodb.com/cloud/atlas
2. Crear un cluster gratuito (M0 Sandbox)
3. Configurar usuario y contraseña
4. Añadir tu IP a la whitelist (o permitir acceso desde cualquier IP: 0.0.0.0/0)
5. Obtener el connection string:
   ```
   mongodb+srv://usuario:password@cluster0.xxxxx.mongodb.net/
   ```
6. Usar este string en el archivo `.env` del backend

### 3. Instalar Visual Studio Code

1. Descargar desde: https://code.visualstudio.com/
2. Ejecutar el instalador
3. Seguir las instrucciones

---

## 🚀 Instalación Paso a Paso

### Paso 1: Descargar el Proyecto

Si tienes el proyecto en un archivo ZIP:

1. Extraer el contenido a una carpeta (ejemplo: `C:\Proyectos\sae` o `~/Proyectos/sae`)
2. Asegúrate de que la estructura sea:
   ```
   sae/
   ├── backend/
   ├── frontend/
   └── README.md
   ```

Si tienes Git instalado:

```bash
# Clonar el repositorio (si aplica)
git clone <url-del-repositorio>
cd sae
```

### Paso 2: Abrir el Proyecto en VS Code

**Método 1: Desde VS Code**
1. Abrir Visual Studio Code
2. Menú: `File` → `Open Folder...` (Windows/Linux) o `File` → `Open...` (Mac)
3. Navegar hasta la carpeta del proyecto (`sae`)
4. Hacer clic en `Select Folder`

**Método 2: Desde la Terminal**
```bash
# Navegar a la carpeta del proyecto
cd /ruta/al/proyecto/sae

# Abrir VS Code
code .
```

### Paso 3: Abrir la Terminal Integrada

- **Windows/Linux:** `Ctrl + ñ` o `Ctrl + '`
- **Mac:** `Cmd + ñ` o `Cmd + '`
- O desde el menú: `Terminal` → `New Terminal`

---

## 🔧 Configuración de VS Code

### Extensiones Recomendadas

1. Abrir el panel de extensiones:
   - **Windows/Linux:** `Ctrl + Shift + X`
   - **Mac:** `Cmd + Shift + X`

2. Buscar e instalar las siguientes extensiones:

#### Esenciales:

- **ES7+ React/Redux/React-Native snippets** (dsznajder.es7-react-js-snippets)
  - Snippets para React

- **ESLint** (dbaeumer.vscode-eslint)
  - Linting de código JavaScript

- **Prettier - Code formatter** (esbenp.prettier-vscode)
  - Formateo automático de código

#### Recomendadas:

- **MongoDB for VS Code** (mongodb.mongodb-vscode)
  - Cliente MongoDB integrado

- **Thunder Client** (rangav.vscode-thunder-client)
  - Cliente REST para probar APIs (alternativa a Postman)

- **GitLens** (eamodio.gitlens)
  - Herramientas Git avanzadas

- **Auto Rename Tag** (formulahendry.auto-rename-tag)
  - Renombra tags HTML/JSX automáticamente

- **Path Intellisense** (christian-kohler.path-intellisense)
  - Autocompletado de rutas

- **npm Intellisense** (christian-kohler.npm-intellisense)
  - Autocompletado de imports de npm

### Configuración de Prettier (Opcional)

Crear archivo `.prettierrc` en la raíz del proyecto:

```json
{
  "semi": true,
  "trailingComma": "none",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2
}
```

### Configuración de ESLint (Opcional)

El proyecto ya incluye configuración de ESLint en el frontend.

---

## ▶️ Ejecutar el Proyecto

### Opción 1: Manualmente (Recomendado para empezar)

#### A. Iniciar el Backend

1. En la terminal de VS Code, navegar al backend:
   ```bash
   cd backend
   ```

2. Instalar dependencias (solo la primera vez):
   ```bash
   npm install
   ```

3. Verificar que MongoDB esté corriendo:
   ```bash
   # Windows
   net start MongoDB

   # Mac
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod
   ```

4. Iniciar el servidor:
   ```bash
   # Modo desarrollo (con auto-reload)
   npm run dev

   # O modo producción
   npm start
   ```

5. Deberías ver:
   ```
   ✅ Connected to MongoDB
   🚀 Server running on http://0.0.0.0:8001
   📊 Database: test_database
   ```

#### B. Iniciar el Frontend

1. Abrir una **nueva terminal** en VS Code:
   - Hacer clic en el icono `+` en el panel de terminal
   - O usar `Ctrl + Shift + ñ` (Windows/Linux) o `Cmd + Shift + ñ` (Mac)

2. Navegar al frontend:
   ```bash
   cd frontend
   ```

3. Instalar dependencias (solo la primera vez):
   ```bash
   npm install
   # O si prefieres yarn:
   yarn install
   ```

4. Iniciar la aplicación:
   ```bash
   npm start
   # O con yarn:
   yarn start
   ```

5. El navegador se abrirá automáticamente en `http://localhost:3000`

### Opción 2: Usar Múltiples Terminales Divididas

1. Abrir la terminal integrada
2. Dividir la terminal:
   - Hacer clic en el icono de división (split terminal)
   - O usar `Ctrl + Shift + 5` (Windows/Linux) o `Cmd + Shift + 5` (Mac)

3. En la terminal de la izquierda:
   ```bash
   cd backend
   npm install  # Solo la primera vez
   npm run dev
   ```

4. En la terminal de la derecha:
   ```bash
   cd frontend
   npm install  # Solo la primera vez
   npm start
   ```

### Opción 3: Usando Tasks de VS Code (Avanzado)

Crear archivo `.vscode/tasks.json` en la raíz del proyecto:

```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Backend",
      "type": "shell",
      "command": "npm run dev",
      "options": {
        "cwd": "${workspaceFolder}/backend"
      },
      "isBackground": true,
      "problemMatcher": []
    },
    {
      "label": "Start Frontend",
      "type": "shell",
      "command": "npm start",
      "options": {
        "cwd": "${workspaceFolder}/frontend"
      },
      "isBackground": true,
      "problemMatcher": []
    },
    {
      "label": "Start All",
      "dependsOn": ["Start Backend", "Start Frontend"],
      "problemMatcher": []
    }
  ]
}
```

Luego ejecutar:
1. `Ctrl + Shift + P` (Windows/Linux) o `Cmd + Shift + P` (Mac)
2. Escribir "Run Task"
3. Seleccionar "Start All"

---

## 🐛 Depuración

### Depurar Backend (Node.js)

1. Crear archivo `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug Backend",
      "skipFiles": ["<node_internals>/**"],
      "program": "${workspaceFolder}/backend/server.js",
      "cwd": "${workspaceFolder}/backend",
      "env": {
        "NODE_ENV": "development"
      }
    }
  ]
}
```

2. Poner breakpoints haciendo clic a la izquierda del número de línea
3. Presionar `F5` o ir a `Run` → `Start Debugging`

### Depurar Frontend (React)

1. Instalar extensión: **Debugger for Chrome**

2. Añadir a `.vscode/launch.json`:

```json
{
  "type": "chrome",
  "request": "launch",
  "name": "Debug Frontend",
  "url": "http://localhost:3000",
  "webRoot": "${workspaceFolder}/frontend/src",
  "sourceMapPathOverrides": {
    "webpack:///src/*": "${webRoot}/*"
  }
}
```

3. Iniciar el frontend primero (`npm start`)
4. Luego presionar `F5` con la configuración "Debug Frontend" seleccionada

---

## ⌨️ Atajos de Teclado Útiles

### Generales

| Acción | Windows/Linux | Mac |
|--------|---------------|-----|
| Abrir paleta de comandos | `Ctrl + Shift + P` | `Cmd + Shift + P` |
| Búsqueda rápida de archivos | `Ctrl + P` | `Cmd + P` |
| Abrir terminal | `Ctrl + ñ` | `Cmd + ñ` |
| Nueva terminal | `Ctrl + Shift + ñ` | `Cmd + Shift + ñ` |
| Dividir terminal | `Ctrl + Shift + 5` | `Cmd + Shift + 5` |
| Cerrar terminal | `Ctrl + W` | `Cmd + W` |
| Panel de extensiones | `Ctrl + Shift + X` | `Cmd + Shift + X` |

### Edición

| Acción | Windows/Linux | Mac |
|--------|---------------|-----|
| Formatear documento | `Shift + Alt + F` | `Shift + Option + F` |
| Comentar/Descomentar línea | `Ctrl + /` | `Cmd + /` |
| Duplicar línea | `Shift + Alt + ↓` | `Shift + Option + ↓` |
| Mover línea arriba/abajo | `Alt + ↑/↓` | `Option + ↑/↓` |
| Selección múltiple | `Alt + Click` | `Option + Click` |
| Buscar en archivo | `Ctrl + F` | `Cmd + F` |
| Buscar en proyecto | `Ctrl + Shift + F` | `Cmd + Shift + F` |

### Navegación

| Acción | Windows/Linux | Mac |
|--------|---------------|-----|
| Ir a definición | `F12` | `F12` |
| Ver referencias | `Shift + F12` | `Shift + F12` |
| Ir a símbolo | `Ctrl + Shift + O` | `Cmd + Shift + O` |
| Cambiar entre archivos | `Ctrl + Tab` | `Cmd + Tab` |

### Depuración

| Acción | Windows/Linux | Mac |
|--------|---------------|-----|
| Iniciar/Continuar | `F5` | `F5` |
| Step Over | `F10` | `F10` |
| Step Into | `F11` | `F11` |
| Step Out | `Shift + F11` | `Shift + F11` |
| Toggle Breakpoint | `F9` | `F9` |

---

## 🐛 Solución de Problemas en VS Code

### 1. Terminal no responde o está "ocupada"

**Solución:**
- Cerrar la terminal: Hacer clic en el icono de papelera
- Abrir nueva terminal: `Ctrl + Shift + ñ` o `Cmd + Shift + ñ`

### 2. "comando no encontrado: npm" o "command not found: node"

**Solución:**
- Reiniciar VS Code después de instalar Node.js
- Si persiste, cerrar completamente VS Code y reiniciar el ordenador
- Verificar que Node.js esté en el PATH:
  ```bash
  # Windows (PowerShell)
  $env:PATH

  # Mac/Linux
  echo $PATH
  ```

### 3. Puerto 8001 o 3000 ya en uso

**Windows:**
```powershell
# Ver qué proceso usa el puerto
netstat -ano | findstr :8001
netstat -ano | findstr :3000

# Matar el proceso (reemplazar <PID> con el número de proceso)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Ver qué proceso usa el puerto
lsof -i :8001
lsof -i :3000

# Matar el proceso
kill -9 <PID>
```

### 4. Extensiones no funcionan

**Solución:**
1. Abrir paleta de comandos: `Ctrl + Shift + P` / `Cmd + Shift + P`
2. Escribir: "Developer: Reload Window"
3. Enter

### 5. Error "Cannot find module"

**Solución:**
```bash
# Eliminar node_modules y reinstalar
cd backend  # o cd frontend
rm -rf node_modules package-lock.json
npm install
```

### 6. Autocompletado no funciona

**Solución:**
1. Asegúrate de tener instalada la extensión correspondiente (ESLint, Prettier)
2. Recargar VS Code
3. Verificar que los archivos `.js` o `.jsx` tengan el lenguaje correcto (abajo a la derecha)

### 7. Git no funciona en la terminal integrada

**Solución:**
- Instalar Git desde: https://git-scm.com/
- Reiniciar VS Code
- Configurar Git:
  ```bash
  git config --global user.name "Tu Nombre"
  git config --global user.email "tu@email.com"
  ```

---

## 📊 Panel de Control de VS Code

### Explorador de Archivos

- **Abrir:** `Ctrl + Shift + E` / `Cmd + Shift + E`
- Navegar por la estructura del proyecto
- Crear nuevos archivos/carpetas: clic derecho

### Búsqueda

- **Abrir:** `Ctrl + Shift + F` / `Cmd + Shift + F`
- Buscar en todo el proyecto
- Reemplazar en múltiples archivos

### Control de Versiones (Git)

- **Abrir:** `Ctrl + Shift + G` / `Cmd + Shift + G`
- Ver cambios
- Hacer commits
- Push/Pull

### Depuración

- **Abrir:** `Ctrl + Shift + D` / `Cmd + Shift + D`
- Ver variables
- Call stack
- Breakpoints

### Extensiones

- **Abrir:** `Ctrl + Shift + X` / `Cmd + Shift + X`
- Instalar/desinstalar extensiones
- Ver extensiones recomendadas

---

## 🔍 Probar la API con Thunder Client

Thunder Client es como Postman, pero integrado en VS Code.

### Instalar Thunder Client

1. `Ctrl + Shift + X` / `Cmd + Shift + X`
2. Buscar "Thunder Client"
3. Instalar

### Crear una Petición

1. Hacer clic en el icono de rayo en la barra lateral
2. Hacer clic en "New Request"

### Ejemplo: Registrar Usuario

1. Método: `POST`
2. URL: `http://localhost:8001/api/auth/register`
3. Headers:
   ```
   Content-Type: application/json
   ```
4. Body (JSON):
   ```json
   {
     "username": "testuser",
     "email": "test@example.com",
     "password": "password123"
   }
   ```
5. Hacer clic en "Send"

### Ejemplo: Login

1. Método: `POST`
2. URL: `http://localhost:8001/api/auth/login`
3. Body:
   ```json
   {
     "email": "test@example.com",
     "password": "password123"
   }
   ```
4. Copiar el `access_token` de la respuesta

### Ejemplo: Obtener Perfil (con autenticación)

1. Método: `GET`
2. URL: `http://localhost:8001/api/auth/profile`
3. Headers:
   ```
   Authorization: Bearer <pegar_token_aqui>
   ```
4. Send

---

## 💡 Consejos Pro

### 1. Snippets Personalizados

Crear archivo `.vscode/snippets.code-snippets`:

```json
{
  "Express Route": {
    "prefix": "exroute",
    "body": [
      "app.$1('$2', async (req, res) => {",
      "  try {",
      "    $3",
      "    res.json({ message: 'Success' });",
      "  } catch (error) {",
      "    res.status(500).json({ detail: error.message });",
      "  }",
      "});"
    ],
    "description": "Express route template"
  }
}
```

### 2. Workspace Settings

Crear `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.exclude": {
    "**/node_modules": true,
    "**/.git": true
  }
}
```

### 3. Live Share (Colaboración en Tiempo Real)

1. Instalar extensión: "Live Share"
2. Compartir sesión con otros desarrolladores
3. Editar código colaborativamente

---

## 📚 Recursos Adicionales

### Documentación Oficial

- **VS Code:** https://code.visualstudio.com/docs
- **Node.js:** https://nodejs.org/docs/
- **Express:** https://expressjs.com/
- **React:** https://react.dev/
- **MongoDB:** https://www.mongodb.com/docs/

### Tutoriales

- **VS Code Tips:** https://code.visualstudio.com/docs/getstarted/tips-and-tricks
- **Node.js Tutorial:** https://nodejs.dev/learn
- **React Tutorial:** https://react.dev/learn

---

**¡Listo para Desarrollar! 🎉**

Si tienes algún problema, revisa la sección de "Solución de Problemas" o consulta los archivos `README.md` e `INSTALACION_MANUAL.md` para más información.
