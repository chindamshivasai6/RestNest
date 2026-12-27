const express = require("express");
const router = express.Router();

const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync.js");

const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

// Index route
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index", { allListings });
  }),
);

// Get new route
router.get("/new", isLoggedIn, (req, res) => {
  res.render("listings/new");
});

// Show route
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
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
  }),
);

// Create route
router.post(
  "/",
  isLoggedIn,
  validateListing,
  wrapAsync(async (req, res) => {
    const { title, description, image, price, location, country } = req.body;

    const newListing = new Listing({
      title,
      description,
      image,
      price,
      location,
      country,
    });

    newListing.owner = req.user._id;

    await newListing.save();

    req.flash("success", "New listing created successfully!");
    res.redirect("/listings");
  }),
);

// Edit route
router.get(
  "/:id/edit",
  isLoggedIn,
  wrapAsync(isOwner),
  wrapAsync(async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
      req.flash("error", "Listing doesn't exist!");
      return res.redirect("/listings");
    }

    res.render("listings/edit.ejs", { listing });
  }),
);

// Update route
router.put(
  "/:id",
  isLoggedIn,
  wrapAsync(isOwner),
  validateListing,
  wrapAsync(async (req, res) => {
    const { id } = req.params;

    const { title, description, image, price, location, country } = req.body;

    await Listing.findByIdAndUpdate(
      id,
      { title, description, image, price, location, country },
      { runValidators: true },
    );

    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
  }),
);

// Delete route
router.delete(
  "/:id",
  isLoggedIn,
  wrapAsync(isOwner),
  wrapAsync(async (req, res) => {
    const { id } = req.params;

    await Listing.findByIdAndDelete(id);

    req.flash("success", "Listing deleted successfully!");
    res.redirect("/listings");
  }),
);

module.exports = router;
