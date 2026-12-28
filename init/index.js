require("dotenv").config();

const mongoose = require("mongoose");
const initData = require("./data.js");

const Listing = require("../models/listing.js");
const User = require("../models/user.js");
const Review = require("../models/review.js");

const cloudinary = require("../cloudConfig.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/restnest");
}

const initDB = async () => {
  // Find the owner for sample listings
const user = await User.findOne({ username: "demo" });
  if (!user) {
    throw new Error("User not found!");
  }

  // Prepare new sample listings
  const listings = initData.data.map((listing) => ({
    ...listing,
    owner: user._id,
    reviews: [],
  }));

  // Validate sample listings before deleting existing data
  for (const listing of listings) {
    await new Listing(listing).validate();
  }

  // Retrieve existing listings for Cloudinary cleanup
  const oldListings = await Listing.find({}).lean();

  // Delete existing listings
  await Listing.deleteMany({});
  console.log("Old listings deleted!");

  // Delete existing reviews
  await Review.deleteMany({});
  console.log("Old reviews deleted!");

  // Insert sample listings
  await Listing.insertMany(listings);
  console.log("Sample listings inserted!");

  // Delete old Cloudinary images
  for (const listing of oldListings) {
    const filename = listing.image?.filename;

    if (filename && filename.startsWith("restnest/")) {
      try {
        await cloudinary.uploader.destroy(filename);
        console.log("Cloudinary image deleted:", filename);
      } catch (err) {
        console.error("Image cleanup failed:", err.message);
      }
    }
  }

  console.log(`${listings.length} listings initialized successfully!`);
};

main()
  .then(async () => {
    console.log("Connected to DB");
    await initDB();
  })
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
