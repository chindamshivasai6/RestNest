const ExpressError = require("./ExpressError.js");

module.exports = async (location, country) => {
  const query = `${location}, ${country}`;

  const params = new URLSearchParams({
    text: query,
    apiKey: process.env.GEOAPIFY_API_KEY,
    limit: "1",
    format: "geojson",
  });

  const response = await fetch(
    `https://api.geoapify.com/v1/geocode/search?${params}`,
    { signal: AbortSignal.timeout(10000) },
  );

  if (!response.ok) {
    console.log("Geoapify status:", response.status);

    throw new ExpressError(502, "Geocoding service failed!");
  }

  const data = await response.json();

  if (!data.features?.length) {
    throw new ExpressError(400, "Location not found!");
  }

  const feature = data.features[0];
  const coords = feature.geometry?.coordinates;
  if (feature.geometry?.type !== "Point" || coords?.length !== 2 || !coords.every(Number.isFinite) || Math.abs(coords[0]) > 180 || Math.abs(coords[1]) > 90 || feature.properties?.result_type === "country" || (feature.properties?.rank?.confidence ?? 1) < 0.5) {
    throw new ExpressError(400, "Location could not be matched reliably. Check the city and country.");
  }
  return feature.geometry;
};
