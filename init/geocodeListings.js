require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const geocode = require("../utils/geoCode.js");

async function main() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/restnest");

  console.log("Connected to MongoDB!");

  const listings = await Listing.find({});

  let updated = 0;
  let skipped = 0;
  let failed = 0;

  for (const listing of listings) {
    // Skip listings that already have coordinates
    if (listing.geometry?.coordinates?.length === 2) {
      skipped++;
      continue;
    }

    try {
      // Generate coordinates using Geoapify
      const geometry = await geocode(listing.location, listing.country);

      // Store coordinates
      listing.geometry = geometry;

      await listing.save();

      updated++;

      console.log(
        `Updated: ${listing.title} - ${listing.location}, ${listing.country}`,
      );
    } catch (err) {
      failed++;

      console.error(`Failed: ${listing.title} - ${err.message}`);
    }

    // Small delay to avoid sending requests too quickly
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log("\n----- Geocoding Summary -----");
  console.log("Total listings:", listings.length);
  console.log("Updated:", updated);
  console.log("Skipped:", skipped);
  console.log("Failed:", failed);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
    console.log("MongoDB connection closed!");
  });
