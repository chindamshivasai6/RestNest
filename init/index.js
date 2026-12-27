const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/restnest");
}

const initDB = async () => {
  const user = await User.findOne({ username: "shivasai" });

  if (!user) {
    console.log("User not found!");
    return;
  }

  await Listing.deleteMany({});

  const listings = initData.data.map((listing) => ({
    ...listing,
    owner: user._id,
  }));

  await Listing.insertMany(listings);

  console.log("Database initialized successfully!");
};

main()
  .then(async () => {
    console.log("Connected to DB");
    await initDB();
  })
  .catch((err) => {
    console.log(err);
  })
  .finally(async () => {
    await mongoose.connection.close();
  });
