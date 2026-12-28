const Listing = require("../models/listing.js");
const Review = require("../models/review.js");

// Create a new review for a specific listing
module.exports.createReview = async (req, res) => {
  let listing = await Listing.findById(req.params.id);

  let newReview = new Review(req.body.review);

  newReview.author = req.user._id;

  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  req.flash("success", "New review added successfully!");
  res.redirect(`/listings/${listing._id}`);
};

// Update an existing review based on its ID
module.exports.updateReview = async (req, res) => {
  const { id, reviewId } = req.params;
  const { rating, comment } = req.body.review;

  await Review.findByIdAndUpdate(
    reviewId,
    { rating, comment },
    { runValidators: true },
  );

  req.flash("success", "Review updated successfully!");
  res.redirect(`/listings/${id}`);
};

// Delete a review and remove its reference from the listing
module.exports.destroyReview = async (req, res) => {
  const { id, reviewId } = req.params;

  await Listing.findByIdAndUpdate(id, {
    $pull: { reviews: reviewId },
  });

  await Review.findByIdAndDelete(reviewId);

  req.flash("success", "Review deleted successfully!");
  res.redirect(`/listings/${id}`);
};
