const express = require("express");
const router = express.Router({ mergeParams: true });

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const wrapAsync = require("../utils/wrapAsync.js");

const {
  isLoggedIn,
  validateReview,
  isReviewAuthor,canReview,
} = require("../middleware.js");

// POST review route
router.post(
  "/",
  isLoggedIn,
  wrapAsync(canReview),
  validateReview,
  wrapAsync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);

    let newReview = new Review(req.body.review);

    newReview.author = req.user._id;

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    req.flash("success", "New review added successfully!");

    res.redirect(`/listings/${listing._id}`);
  }),
);

// UPDATE review route
router.put(
  "/:reviewId",
  isLoggedIn,
  wrapAsync(isReviewAuthor),
  validateReview,
  wrapAsync(async (req, res) => {
    const { id, reviewId } = req.params;
    const { rating, comment } = req.body.review;

    await Review.findByIdAndUpdate(
      reviewId,
      { rating, comment },
      { runValidators: true }
    );

    req.flash("success", "Review updated successfully!");
    res.redirect(`/listings/${id}`);
  })
);


// DELETE review route
router.delete(
  "/:reviewId",
  isLoggedIn,
  wrapAsync(isReviewAuthor),
  wrapAsync(async (req, res) => {
    const { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, {
      $pull: { reviews: reviewId },
    });

    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted successfully!");
    res.redirect(`/listings/${id}`);
  }),
);

module.exports = router;
