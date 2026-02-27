// 1. Importaciones (Siempre en la cabecera)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// 2. Configuración e instanciación de Base de Datos
const firebaseConfig = {
  apiKey: "AIzaSyD5j9f6Humpt5A8Of9JuO7U-g1QPT2SrWQ",
  authDomain: "telemetriamapbox.firebaseapp.com",
  projectId: "telemetriamapbox",
  storageBucket: "telemetriamapbox.firebasestorage.app",
  messagingSenderId: "943915105310",
  appId: "1:943915105310:web:7432c96a63b5b72a73020f",
  measurementId: "G-0N7YQJKR01"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 3. Configuración e instanciación del Renderizador (Mapbox)
mapboxgl.accessToken = 'pk.eyJ1IjoibWVsYW5pbGlhNCIsImEiOiJjbW0yODBneHAwNHZ1MnFwdWNmOHBsNDl0In0.kLVjuGGIXuB4K6zZd7-Ezg';

const mapa = new mapboxgl.Map({
    container: 'mapa',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [-68.1500, -16.5000],
    zoom: 14
});

const elMarcador = document.createElement('div');
// 2. Le asignamos la clase CSS que acabamos de diseñar
elMarcador.className = 'marcador-pastel';

// 3. Instanciamos el marcador de Mapbox pasándole nuestro elemento
const marcador = new mapboxgl.Marker({ element: elMarcador })
    .setLngLat([-68.1500, -16.5000]) // Posición inicial
    .addTo(mapa); // Lo añadimos al mapa

// =====================================================================
// 4. EL OBSERVADOR ASÍNCRONO (Donde ocurre la magia de la UI)
// =====================================================================

onSnapshot(doc(db, "Rastreo", "Mi_Celular"), (documento) => {
    if (documento.exists()) {
        // A. Extraemos la matriz de datos de la base de datos
        const datos = documento.data();
        const lat = datos.latitud;
        const lng = datos.longitud;

        // B. Lógica Geométrica: Actualizamos el plano cartesiano
        const vectorPosicion = [lng, lat];
        marcador.setLngLat(vectorPosicion);
        //mapa.flyTo({ center: vectorPosicion, speed: 1.5 });

        // C. Lógica de Presentación (¡Aquí va tu código!)
        // Ahora sí podemos usar 'datos.hora' porque estamos dentro del Scope correcto
        const fecha = new Date(datos.hora);
        const horaLegible = fecha.toLocaleTimeString(); // Formato HH:MM:SS

        // Reducimos las coordenadas a 5 decimales para estética visual
        const latTexto = lat.toFixed(5);
        const lngTexto = lng.toFixed(5);

        // Modificamos el árbol DOM para proyectar los datos en la pantalla
        document.getElementById('datos-texto').innerHTML = `
            Latitud: ${latTexto}<br>
            Longitud: ${lngTexto}<br>
            Hora: ${horaLegible}
        `;

        console.log("Vector procesado a las " + horaLegible + ":", vectorPosicion);
    }

});
