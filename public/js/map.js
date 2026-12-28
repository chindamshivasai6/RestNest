(() => {
  const container = document.getElementById('map');
  if (!container) return;
  const status = document.getElementById('map-status');
  const fail = message => { if(status){status.textContent=message;status.hidden=false;} };
  try {
    const coordinates = JSON.parse(container.dataset.coordinates);
    if (!Array.isArray(coordinates) || coordinates.length !== 2 || !coordinates.every(Number.isFinite) || Math.abs(coordinates[0])>180 || Math.abs(coordinates[1])>90) throw new Error('Invalid location coordinates.');
    if (!container.dataset.token?.startsWith('pk.')) throw new Error('Map public token is missing or invalid.');
    if (!window.mapboxgl) throw new Error('Map library could not load.');
    mapboxgl.accessToken = container.dataset.token;
    const map = new mapboxgl.Map({container,style:'mapbox://styles/mapbox/streets-v12',center:coordinates,zoom:12});
    map.addControl(new mapboxgl.NavigationControl(),'top-right');
    const popup = new mapboxgl.Popup({offset:25}).setText(`${container.dataset.title} — ${container.dataset.location}, ${container.dataset.country}`);
    new mapboxgl.Marker({color:'#7c3aed'}).setLngLat(coordinates).setPopup(popup).addTo(map);
    map.on('load',()=>{map.resize();if(status)status.hidden=true;});
    map.on('error',()=>{if(!map.loaded())fail('Map could not load. Check your connection or Mapbox token permissions.');});
    if(window.ResizeObserver) new ResizeObserver(()=>map.resize()).observe(container);
  } catch(error){fail(error.message);}
})();
