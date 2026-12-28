const Listing = require("../models/listing");
const uploadImage = require("../utils/uploadImage.js");
const cloudinary = require("../cloudConfig.js");
const ExpressError = require("../utils/ExpressError.js");
const geocode = require("../utils/geocode.js");

const categories = require("../utils/categories");
const { browseOptions, averageRating } = require("../utils/browse");
module.exports.index = async (req, res) => {
  const { filter, q, category, sort } = browseOptions(req.query);
  const query = Listing.find(filter).populate("reviews", "rating");
  if (sort === "price-asc") query.sort({ price: 1, _id: 1 });
  else if (sort === "price-desc") query.sort({ price: -1, _id: 1 });
  else query.sort({ _id: -1 });
  const allListings = await query.lean();
  for (const listing of allListings)
    listing.averageRating = averageRating(listing.reviews);
  if (sort === "rating")
    allListings.sort(
      (a, b) => (b.averageRating ?? -1) - (a.averageRating ?? -1),
    );
  res.render("listings/index", { allListings, q, category, sort, categories });
};

module.exports.myListings = async (req, res) => {
  const allListings = await Listing.find({ owner: req.user._id })
    .sort({ _id: -1 })
    .lean();
  res.render("listings/mine", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new");
};

module.exports.showListing = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
        select: "username",
      },
    })
    .populate("owner", "username");

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {
  const { title, description, price, location, country, category } = req.body;

  if (!req.file) {
    throw new ExpressError(400, "Please upload a listing image!");
  }

  // Get coordinates from Geoapify
  const geometry = await geocode(location, country);

  // Upload image to Cloudinary
  const result = await uploadImage(req.file.buffer);

  const newListing = new Listing({
    title,
    description,
    price,
    location,
    country,
    geometry,
    category,
    image: {
      url: result.secure_url,
      filename: result.public_id,
    },
  });

  newListing.owner = req.user._id;

  try {
    await newListing.save();
  } catch (err) {
    // Delete uploaded image if database saving fails
    try {
      await cloudinary.uploader.destroy(result.public_id);
    } catch (cleanupError) {
      console.error("Image cleanup failed:", cleanupError.message);
    }

    throw err;
  }

  req.flash("success", "New listing created successfully!");
  res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing doesn't exist!");
    return res.redirect("/listings");
  }

  res.render("listings/edit.ejs", { listing });
};

module.exports.updateListing = async (req, res) => {
  const { id } = req.params;

  const { title, description, price, location, country, category } = req.body;

  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing doesn't exist!");
    return res.redirect("/listings");
  }

  // Store the old image details
  const oldImage = listing.image?.filename;

  // Update coordinates only if location or country changes
  // Also geocode existing listings that don't have coordinates
  if (
    listing.location !== location ||
    listing.country !== country ||
    listing.geometry?.coordinates?.length !== 2
  ) {
    listing.geometry = await geocode(location, country);
  }

  // Update listing details
  listing.category = category;
  listing.title = title;
  listing.description = description;
  listing.price = price;
  listing.location = location;
  listing.country = country;

  let newImage;

  // Upload new image only if provided
  if (req.file) {
    newImage = await uploadImage(req.file.buffer);

    listing.image = {
      url: newImage.secure_url,
      filename: newImage.public_id,
    };
  }

  try {
    await listing.save();
  } catch (err) {
    // Remove newly uploaded image if database saving fails
    if (newImage) {
      try {
        await cloudinary.uploader.destroy(newImage.public_id);
      } catch (cleanupError) {
        console.error("Image cleanup failed:", cleanupError.message);
      }
    }

    throw err;
  }

  // Delete old Cloudinary image after successful database update
  if (newImage && oldImage && oldImage.startsWith("restnest/")) {
    try {
      await cloudinary.uploader.destroy(oldImage);
    } catch (err) {
      console.error("Old image deletion failed:", err.message);
    }
  }

  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  const { id } = req.params;

  const deletedListing = await Listing.findByIdAndDelete(id);

  if (!deletedListing) {
    req.flash("error", "Listing doesn't exist!");
    return res.redirect("/listings");
  }

  const filename = deletedListing.image?.filename;

  // Delete image only if it belongs to our Cloudinary folder
  if (filename && filename.startsWith("restnest/")) {
    try {
      await cloudinary.uploader.destroy(filename);
    } catch (err) {
      console.error("Cloudinary image deletion failed:", err.message);
    }
  }

  req.flash("success", "Listing deleted successfully!");
  res.redirect("/listings");
};
