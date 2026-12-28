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
  );

  if (!response.ok) {
    console.log("Geoapify status:", response.status);

    throw new ExpressError(502, "Geocoding service failed!");
  }

  const data = await response.json();

  if (!data.features?.length) {
    throw new ExpressError(400, "Location not found!");
  }

  return data.features[0].geometry;
};
