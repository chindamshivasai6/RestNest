const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const listingController = require("../controllers/listings.js");
const upload = require("../utils/multerConfig.js");

const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");

// Index and Create
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("image"),
    validateListing,
    wrapAsync(listingController.createListing),
  );

// New Listing Form
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.get("/my-listings", isLoggedIn, wrapAsync(listingController.myListings));

// Show, Update and Delete
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn,
    wrapAsync(isOwner),
    upload.single("image"),
    validateListing,
    wrapAsync(listingController.updateListing),
  )
  .delete(
    isLoggedIn,
    wrapAsync(isOwner),
    wrapAsync(listingController.destroyListing),
  );

// Edit Listing Form
router.get(
  "/:id/edit",
  isLoggedIn,
  wrapAsync(isOwner),
  wrapAsync(listingController.editListing),
);

module.exports = router;
