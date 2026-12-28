const express = require("express");
const router = express.Router({ mergeParams: true });

const wrapAsync = require("../utils/wrapAsync.js");
const reviewController = require("../controllers/reviews.js");

const {
  isLoggedIn,
  validateReview,
  isReviewAuthor,
  canReview,
} = require("../middleware.js");

// Create review
router.post(
  "/",
  isLoggedIn,
  wrapAsync(canReview),
  validateReview,
  wrapAsync(reviewController.createReview),
);

// Update and delete review
router
  .route("/:reviewId")
  .put(
    isLoggedIn,
    wrapAsync(isReviewAuthor),
    validateReview,
    wrapAsync(reviewController.updateReview),
  )
  .delete(
    isLoggedIn,
    wrapAsync(isReviewAuthor),
    wrapAsync(reviewController.destroyReview),
  );

module.exports = router;
