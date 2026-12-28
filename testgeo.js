require("dotenv").config();

const geocode = require("./utils/geoCode.js");

async function test() {
  try {
    const geometry = await geocode("Hyderabad", "India");
    console.log(geometry);
  } catch (err) {
    console.error(err.message);
  }
}

test();
