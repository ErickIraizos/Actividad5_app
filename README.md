# 🌤️ Clima por Ciudad - Aplicación Móvil Híbrida

Una aplicación móvil híbrida desarrollada con React Native, Expo y Next.js que permite consultar el clima actual de cualquier ciudad del mundo. La aplicación funciona tanto en web como en dispositivos móviles iOS y Android.

## ✨ Características

- 🌍 Consulta el clima de cualquier ciudad del mundo
- 📱 Aplicación móvil híbrida (iOS, Android y Web)
- 🎨 Interfaz moderna y responsiva con Tailwind CSS
- 🌈 Colores dinámicos según las condiciones climáticas
- 📊 Información detallada del clima:
  - Temperatura actual y sensación térmica
  - Humedad y presión atmosférica
  - Velocidad y dirección del viento
  - Visibilidad e índice UV
  - Nubosidad y punto de rocío
- 🌐 API gratuita de Open-Meteo
- 🔄 Actualizaciones en tiempo real

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework para desarrollo móvil
- **Expo** - Plataforma para desarrollo y despliegue
- **Next.js** - Framework de React para web
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **NativeWind** - Tailwind CSS para React Native
- **Lucide React** - Iconos modernos
- **Radix UI** - Componentes de interfaz de usuario

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior)
- **pnpm** (gestor de paquetes recomendado)
- **Expo CLI** (para desarrollo móvil)
- **Expo Go** app en tu dispositivo móvil (disponible en App Store y Google Play)

### Instalación de herramientas globales

```bash
# Instalar pnpm (si no lo tienes)
npm install -g pnpm

# Instalar Expo CLI
npm install -g @expo/cli
```

## 🚀 Instalación

1. **Clonar el repositorio**
```bash
git clone <url-del-repositorio>
cd weather-app
```

2. **Instalar dependencias**
```bash
pnpm install
```

3. **Configurar variables de entorno** (opcional)
```bash
# No se requieren variables de entorno adicionales
# La app usa la API gratuita de Open-Meteo
```

## 💻 Ejecución en Web (Next.js)

Para ejecutar la aplicación en el navegador web:

```bash
# Modo desarrollo
pnpm dev

# La aplicación estará disponible en http://localhost:3000
```

### Comandos adicionales para web:
```bash
# Construir para producción
pnpm build

# Iniciar en modo producción
pnpm start

# Linting
pnpm lint
```

## 📱 Ejecución en Móvil (Expo Go)

### Opción 1: Usar Expo Go (Recomendado para desarrollo)

1. **Iniciar el servidor de desarrollo de Expo**
```bash
pnpm expo:start
```

2. **Escanear el código QR**
   - **iOS**: Abre la cámara y escanea el código QR
   - **Android**: Abre la app Expo Go y escanea el código QR

### Opción 2: Ejecutar en emuladores

**Para Android:**
```bash
pnpm expo:android
```

**Para iOS:**
```bash
pnpm expo:ios
```

### Comandos adicionales para móvil:
```bash
# Iniciar solo para Android
pnpm expo:android

# Iniciar solo para iOS
pnpm expo:ios

# Iniciar para web a través de Expo
pnpm expo:web

# Limpiar caché de Expo
npx expo start --clear
```

## 📂 Estructura del Proyecto

```
weather-app/
├── app/                    # Páginas de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página principal (móvil)
│   └── web-page.tsx       # Página específica para web
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes de UI (shadcn/ui)
│   └── theme-provider.tsx # Proveedor de temas
├── assets/               # Recursos estáticos
├── hooks/                # Hooks personalizados
├── lib/                  # Utilidades y configuraciones
├── public/               # Archivos públicos
├── App.tsx              # Entrada principal para Expo
├── app.json             # Configuración de Expo
├── babel.config.js      # Configuración de Babel
├── metro.config.js      # Configuración de Metro
├── tailwind.config.js   # Configuración de Tailwind CSS
├── package.json         # Dependencias y scripts
└── README.md           # Este archivo
```

## 🔧 Configuración

### Configuración de Expo (app.json)
```json
{
  "expo": {
    "name": "Clima por Ciudad",
    "slug": "clima-por-ciudad",
    "version": "1.0.0",
    "orientation": "portrait",
    "platforms": ["ios", "android", "web"]
  }
}
```

### Configuración de Tailwind CSS
La aplicación utiliza Tailwind CSS tanto para web como para móvil a través de NativeWind.

## 📚 Uso de la Aplicación

1. **Buscar una ciudad**: Ingresa el nombre de cualquier ciudad en el campo de búsqueda
2. **Ver resultados**: La aplicación mostrará:
   - Temperatura actual y sensación térmica
   - Descripción de las condiciones climáticas
   - Datos detallados como humedad, viento, presión, etc.
3. **Colores dinámicos**: La interfaz cambia de color según las condiciones climáticas:
   - ☀️ Amarillo/Naranja para días soleados
   - ☁️ Gris para días nublados
   - 🌧️ Azul para días lluviosos
   - ❄️ Blanco/Azul claro para días nevados
   - ⛈️ Púrpura/Gris para tormentas

## 🌐 API Utilizada

La aplicación utiliza la **Open-Meteo API**, que es gratuita y no requiere clave de API:

- **Geocoding API**: Para buscar coordenadas de ciudades
- **Weather Forecast API**: Para obtener datos meteorológicos actuales

Endpoints utilizados:
- `https://geocoding-api.open-meteo.com/v1/search`
- `https://api.open-meteo.com/v1/forecast`

## 🚀 Despliegue

### Despliegue Web (Vercel/Netlify)
```bash
# Construir para producción
pnpm build

# Los archivos estáticos estarán en la carpeta .next/
```

### Despliegue Móvil (Expo)
```bash
# Construir para Android
npx expo build:android

# Construir para iOS
npx expo build:ios

# Publicar en Expo
npx expo publish
```

## 🐛 Solución de Problemas

### Problemas comunes:

1. **Error de Metro bundler**
```bash
npx expo start --clear
```

2. **Problemas con dependencias**
```bash
rm -rf node_modules
pnpm install
```

3. **Error en iOS Simulator**
```bash
npx expo install --fix
```

4. **Problemas con Tailwind CSS**
```bash
# Verificar que NativeWind esté configurado correctamente
npx tailwindcss --version
```

## 📱 Compatibilidad

- **iOS**: 11.0+
- **Android**: API 21+ (Android 5.0+)
- **Web**: Navegadores modernos (Chrome, Firefox, Safari, Edge)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abre un Pull Request



#
