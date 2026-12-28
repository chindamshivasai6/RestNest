const mapContainer = document.getElementById("map");

if (mapContainer) {
  const mapToken = mapContainer.dataset.token;

  const coordinates = JSON.parse(mapContainer.dataset.coordinates);

  const title = mapContainer.dataset.title;
  const location = mapContainer.dataset.location;
  const country = mapContainer.dataset.country;

  mapboxgl.accessToken = mapToken;

  // Initialize map
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v12",
    center: coordinates,
    zoom: 12,
  });

  // Add zoom and navigation controls
  map.addControl(new mapboxgl.NavigationControl(), "top-right");

  // Create popup
  const popup = new mapboxgl.Popup({
    offset: 25,
  }).setText(`${title} — ${location}, ${country}`);

  // Add location marker
  const marker = new mapboxgl.Marker({
    color: "#fe424d",
  })
    .setLngLat(coordinates)
    .setPopup(popup)
    .addTo(map);
}
