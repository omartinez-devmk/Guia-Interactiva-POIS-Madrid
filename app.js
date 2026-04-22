document.addEventListener("DOMContentLoaded", () => {

  // 📦 Lista de puntos de interés (simulación de datos tipo backend/API)
  // Cada POI contiene información básica + coordenadas + recurso multimedia asociado
  const pois = [
    {
      name: "Museo del Prado",
      desc: "Uno de los museos más importantes del mundo.",
      lat: 40.4138,
      lon: -3.6921,
      media: "museo_prado.mp4"
    },
    {
      name: "Parque del Retiro",
      desc: "Pulmón verde en el centro de Madrid.",
      lat: 40.4153,
      lon: -3.6844,
      media: "retiro.mp4"
    },
    {
      name: "Puerta de Alcalá",
      desc: "Icono histórico de la ciudad de Madrid.",
      lat: 40.4190,
      lon: -3.6887,
      media: "puerta_alcala.mp4"
    }
  ];

  // 🎯 Captura de elementos del DOM (interfaz de usuario)
  const list = document.getElementById("poi-list");     // contenedor de lista de POIs
  const video = document.getElementById("videoPlayer");  // reproductor multimedia
  const status = document.getElementById("status");      // zona de mensajes al usuario
  const modal = document.getElementById("videoModal");   // ventana modal del vídeo
  const closeModal = document.getElementById("closeModal"); // botón de cerrar modal

  // 🎬 Función encargada de abrir el reproductor de vídeo
  // Se carga el archivo multimedia asociado al POI y se muestra en modal
  function openVideo(src) {
    video.src = src;               // asigna el vídeo dinámicamente
    modal.style.display = "flex";  // muestra el modal (overlay)
    video.play();                  // reproducción automática
  }

  // ❌ Función para cerrar el reproductor modal
  function closeVideo() {
    modal.style.display = "none";  // oculta modal
    video.pause();                 // pausa reproducción
    video.src = "";                // libera recurso multimedia (optimización)
  }

  // 🧩 Evento: cerrar modal al pulsar el botón X
  if (closeModal) {
    closeModal.addEventListener("click", closeVideo);
  }

  // 🧩 Evento UX: cerrar modal si el usuario hace click fuera del vídeo
  window.addEventListener("click", (e) => {
    if (e.target === modal) closeVideo();
  });

  // 🌍 Exponemos la función globalmente para poder usarla desde Leaflet (popups HTML)
  // Esto es necesario porque los popups no tienen acceso directo al scope del script
  window.openVideo = openVideo;

  // 🗺️ Inicialización del mapa usando Leaflet
  // Centro inicial: Madrid
  const map = L.map('map').setView([40.4168, -3.7038], 14);

  // 🧱 Capa base del mapa (OpenStreetMap - gratuito y sin API key)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  // 📍 Render de POIs (doble salida: lista + mapa)
  pois.forEach(poi => {

    // ==========================
    // 🧾 1. INTERFAZ LISTA
    // ==========================

    const div = document.createElement("div");
    div.className = "poi";

    // Generación dinámica de tarjeta de POI
    div.innerHTML = `
      <h3>${poi.name}</h3>
      <p>${poi.desc}</p>
      <button>▶ Reproducir guía</button>
    `;

    // Evento: reproducir vídeo desde la lista
    div.querySelector("button").addEventListener("click", () => {
      openVideo(poi.media);
    });

    // Añadimos la tarjeta al DOM
    list.appendChild(div);

    // ==========================
    // 🗺️ 2. MAPA INTERACTIVO
    // ==========================

    // Creación de marcador en el mapa por cada POI
    const marker = L.marker([poi.lat, poi.lon]).addTo(map);

    // Popup asociado al marcador con acción multimedia
    marker.bindPopup(`
      <b>${poi.name}</b><br>
      ${poi.desc}<br>
      <button onclick="openVideo('${poi.media}')">▶ Ver guía</button>
    `);
  });

  // 📏 Función Haversine: cálculo de distancia entre coordenadas geográficas
  // Devuelve distancia en metros entre dos puntos GPS
  function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3; // radio de la Tierra en metros

    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;

    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lon2 - lon1) * Math.PI / 180;

    const a =
      Math.sin(Δφ / 2) ** 2 +
      Math.cos(φ1) * Math.cos(φ2) *
      Math.sin(Δλ / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  // 🌍 GEOLOCALIZACIÓN EN TIEMPO REAL
  // Se usa watchPosition para seguimiento continuo del usuario
  if (navigator.geolocation) {
    navigator.geolocation.watchPosition(
      (pos) => {

        // 📍 Coordenadas actuales del usuario
        const userLat = pos.coords.latitude;
        const userLon = pos.coords.longitude;

        // 🗺️ Recentrado del mapa en el usuario (experiencia tipo GPS)
        map.setView([userLat, userLon], 15);

        // 📌 Eliminamos marcador anterior del usuario para evitar duplicados
        if (window.userMarker) {
          map.removeLayer(window.userMarker);
        }

        // 📍 Nuevo marcador del usuario
        window.userMarker = L.marker([userLat, userLon])
          .addTo(map)
          .bindPopup("📍 Estás aquí")
          .openPopup();

        // 🚨 Sistema de detección de proximidad
        let near = false;

        pois.forEach(poi => {
          const dist = getDistance(userLat, userLon, poi.lat, poi.lon);

          // Si el usuario está a menos de 150 metros del POI
          if (dist < 150) {
            status.textContent = `🚨 Cerca de: ${poi.name} (${Math.round(dist)}m)`;
            near = true;
          }
        });

        // 📍 Estado por defecto si no hay POIs cercanos
        if (!near) {
          status.textContent = "📍 Explorando... no hay POIs cercanos";
        }

      },
      (error) => {
        // ⚠️ Manejo de error de geolocalización (permisos o fallo técnico)
        status.textContent = "⚠️ No se pudo obtener la ubicación";
      },
      {
        enableHighAccuracy: true // mejora precisión (aunque consume más batería)
      }
    );
  }

});