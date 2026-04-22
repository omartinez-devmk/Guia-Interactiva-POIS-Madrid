# 🌍 Guía Interactiva de Puntos de Interés (POI)

## 📌 Descripción del proyecto

Esta aplicación web es una **guía interactiva de puntos de interés (POI)** diseñada para ofrecer una experiencia turística digital en la ciudad de Madrid.

El objetivo principal es combinar **geolocalización en tiempo real**, **visualización en mapa interactivo** y **reproducción de contenido multimedia** (vídeo) para actuar como una guía virtual inteligente.

Cada punto de interés incluye información descriptiva, ubicación geográfica y un contenido multimedia asociado que se puede reproducir bajo demanda.

---

## 🚀 Funcionalidades principales

- 🗺️ Mapa interactivo con Leaflet
- 📍 Geolocalización del usuario en tiempo real
- 🏛️ Marcadores personalizados para cada punto de interés
- 🎥 Reproducción de vídeos asociados a cada POI
- 📌 Detección de proximidad entre usuario y POIs
- 💬 Interfaz dinámica y responsive

---

## ▶️ Cómo ejecutar el proyecto

Este proyecto no requiere instalación de dependencias ni frameworks adicionales.

### 1. Descargar o clonar el proyecto

```bash
git clone <repositorio>

2. Abrir el proyecto

Abre la carpeta del proyecto en tu editor (por ejemplo VS Code).

3. Ejecutar la aplicación

Puedes ejecutarlo de dos formas:

Opción recomendada (Live Server)
Instala la extensión Live Server en VS Code
Haz clic derecho sobre index.html
Selecciona “Open with Live Server”
Opción alternativa
Abre directamente el archivo index.html en el navegador

⚠️ Importante: La geolocalización puede no funcionar correctamente si no se usa un servidor local.

🧠 Decisiones de diseño e implementación
🗺️ 1. Uso de Leaflet para el mapa

Se ha elegido la librería Leaflet por su facilidad de integración, ligereza y compatibilidad con OpenStreetMap.

Permite:

Renderizar mapas interactivos sin coste
Añadir marcadores personalizados
Gestionar eventos de usuario de forma sencilla
🎥 2. Reproductor multimedia HTML5

Se ha utilizado el elemento nativo <video> de HTML5, lo que permite:

Evitar dependencias externas
Garantizar compatibilidad en todos los navegadores modernos
Control total mediante JavaScript

El vídeo se muestra dentro de un modal (ventana emergente) para mejorar la experiencia de usuario y evitar saturación visual en la interfaz principal.

📍 3. Sistema de geolocalización

Se ha implementado la API de Geolocalización del navegador (navigator.geolocation) para:

Obtener la posición actual del usuario
Compararla con los puntos de interés
Detectar proximidad mediante cálculo de distancia (fórmula de Haversine)

Cuando el usuario se encuentra cerca de un POI, la aplicación muestra una notificación contextual en pantalla.

🎯 4. Experiencia de usuario (UX)

Se ha priorizado:

Interfaz limpia y minimalista
Interacción directa (click en POIs o mapa)
Feedback visual inmediato
Diseño responsive adaptable a móvil y escritorio
🔐 Privacidad y seguridad en geolocalización

El uso de geolocalización en aplicaciones web implica una serie de consideraciones importantes en materia de privacidad y seguridad:

⚠️ 1. Consentimiento del usuario

Los navegadores modernos requieren que el usuario otorgue permiso explícito para acceder a su ubicación. Esto garantiza que la información no se obtenga de forma oculta.

🔒 2. Protección de datos sensibles

La ubicación geográfica es un dato personal sensible. Su uso debe estar limitado exclusivamente al propósito funcional de la aplicación (en este caso, mostrar puntos de interés cercanos).

No debe almacenarse ni enviarse a servidores externos sin el consentimiento del usuario.

🌐 3. Ejecución local y control de datos

En este proyecto:

La geolocalización se procesa completamente en el navegador
No se envían datos a servidores externos
No se realiza almacenamiento persistente de ubicaciones

Esto reduce riesgos de filtración o uso indebido de datos.

🧭 4. Buenas prácticas recomendadas
Informar siempre al usuario del uso de su ubicación
Minimizar el uso de geolocalización (solo cuando sea necesario)
Evitar almacenamiento innecesario de datos de localización
Usar conexiones seguras (HTTPS) en entornos reales
📌 Conclusión

Este proyecto demuestra la integración de tecnologías web modernas como:

APIs del navegador
Mapas interactivos
Multimedia HTML5
Geolocalización en tiempo real

Todo ello orientado a construir una experiencia de usuario inmersiva tipo guía turística digital.