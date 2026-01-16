# VehiculosApp - Expo React Native

Aplicación móvil desarrollada con Expo y React Native que replica pixel perfect el diseño de Figma de una pantalla de gestión de vehículos.

## 📸 Capturas de pantalla

### Diseño de Figma

<img src="assets/images/figma-design.png" alt="Diseño de Figma" width="300"/>

### Ejecución de la aplicación

<img src="assets/images/app-execution.png" alt="Ejecución de la aplicación" width="300"/>

## 🚀 Tecnologías

- **Expo SDK**: Última versión
- **React Native**: Soporte para Android e iOS
- **TypeScript**: Tipado estático
- **React Native SVG**: Renderizado de iconos vectoriales
- **Expo Google Fonts**: Fuentes Nunito y Kalam

## 📋 Requisitos previos

- Node.js (v18 o superior)
- npm o yarn
- Expo Go app (para testing en dispositivos físicos)
- Android Studio / Xcode (para emuladores)

## 🔧 Instalación

1. Las dependencias ya están instaladas. Si necesitas reinstalarlas:

```bash
npm install
```

2. Para iniciar el proyecto:

```bash
npm start
```

3. Para ejecutar en plataformas específicas:

```bash
# Android
npm run android

# iOS (requiere macOS)
npm run ios

# Web
npm run web
```

## 📱 Características implementadas

### Diseño Pixel Perfect

- ✅ Colores exactos del diseño de Figma
- ✅ Tipografías Nunito (SemiBold, Bold, ExtraBold) y Kalam (Bold)
- ✅ Espaciados y dimensiones precisas
- ✅ Bordes, sombras y layout idénticos
- ✅ Status bar de iOS con hora y iconos
- ✅ Logo y navegación superior
- ✅ Inputs de placas de vehículos
- ✅ Lista de vehículos con iconos
- ✅ Botón de "Agregar Vehículo"
- ✅ Navegación inferior con 5 iconos

### Componentes

- **App.tsx**: Componente principal con toda la UI
- **components/Icons.tsx**: Iconos SVG personalizados

### Assets

- Imagen de fondo (fondo-light.png)
- Iconos SVG vectoriales

## 🎨 Colores utilizados

- **Naranja principal**: #FF4D00
- **Blanco**: #FFFFFF
- **Negro**: #020202
- **Gris claro**: #F0F0F1
- **Gris medio**: #D9D9D9
- **Negro oscuro**: #080808

## 📐 Dimensiones

- Ancho de pantalla: 375px
- Alto de pantalla: 852px (iPhone estándar)

## 🔤 Tipografías

- **Nunito SemiBold (600)**: Texto de inputs
- **Nunito Bold (700)**: Botones
- **Nunito ExtraBold (800)**: Títulos e información
- **Kalam Bold (700)**: Hora en status bar

## 📱 Compatibilidad

- ✅ Android
- ✅ iOS
- ⚠️ Web (parcial - diseñado para mobile)

## 📂 Estructura del proyecto

```
VehiculosApp/
├── assets/
│   └── images/          # Imágenes y SVGs de Figma
├── components/
│   └── Icons.tsx        # Componentes de iconos SVG
├── App.tsx              # Componente principal
├── app.json             # Configuración de Expo
└── package.json         # Dependencias
```

## 🐛 Solución de problemas

Si encuentras errores al iniciar:

1. Limpia el caché:

```bash
npm start -- --clear
```

2. Reinstala dependencias:

```bash
rm -rf node_modules
npm install
```

3. Verifica que Expo CLI esté actualizado:

```bash
npm install -g expo-cli@latest
```

## 📝 Notas

- El diseño está optimizado para dispositivos móviles con proporciones 375x852
- Todos los elementos están posicionados de forma absoluta para replicar exactamente el diseño de Figma
- Los iconos están implementados como componentes SVG nativos para mejor rendimiento
- El fondo es una imagen importada desde los assets de Figma

## 👨‍💻 Desarrollo

Para hacer cambios en el diseño, edita:

- **App.tsx**: Para modificar la estructura y estilos
- **components/Icons.tsx**: Para ajustar los iconos SVG

Todos los valores de posición, tamaño, color y tipografía están extraídos directamente del diseño de Figma.
