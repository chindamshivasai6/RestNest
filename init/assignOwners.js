const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/restnest");
}

const initDB = async () => {
  const user = await User.findOne({ username: "demo" });

  if (!user) {
    console.log("User not found!");
    return;
  }

  const result = await Listing.updateMany(
    { owner: null },
    { $set: { owner: user._id } },
  );

  console.log(`${result.modifiedCount} listings updated!`);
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
