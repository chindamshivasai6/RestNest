const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");

// Authentication middleware
module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    // Preserve appropriate redirect URL
    if (req.method === "GET") {
      req.session.redirectUrl = req.originalUrl;
    } else if (req.params.id) {
      req.session.redirectUrl = `/listings/${req.params.id}`;
    } else {
      req.session.redirectUrl = "/listings";
    }

    req.flash("error", "You must be logged in!");
    return res.redirect("/login");
  }

  next();
};

// Preserve redirect URL before Passport authentication
module.exports.saveRedirectUrl = (req, res, next) => {
  if (req.session.redirectUrl) {
    res.locals.redirectUrl = req.session.redirectUrl;
  }

  next();
};

// Listing authorization middleware
module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;

  let listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  if (!req.user || !listing.owner || !listing.owner.equals(req.user._id)) {
    req.flash("error", "You do not have permission to modify this listing!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

// Review authorization middleware
module.exports.isReviewAuthor = async (req, res, next) => {
  let { id, reviewId } = req.params;

  let listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  let review = await Review.findById(reviewId);

  if (!review) {
    req.flash("error", "Review does not exist!");
    return res.redirect(`/listings/${id}`);
  }

  // Check whether the review belongs to this listing
  if (!listing.reviews.some((r) => r.equals(review._id))) {
    req.flash("error", "This review does not belong to this listing!");
    return res.redirect(`/listings/${id}`);
  }

  // Check whether logged-in user is the review author
  if (!req.user || !review.author || !review.author.equals(req.user._id)) {
    req.flash("error", "You do not have permission to modify this review!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};

// Server-side listing validation
module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// Server-side review validation
module.exports.validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);

  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.canReview = async (req, res, next) => {
  const { id } = req.params;

  const listing = await Listing.findById(id).populate("reviews");

  if (!listing) {
    req.flash("error", "Listing does not exist!");
    return res.redirect("/listings");
  }

  // Prevent owners from reviewing their own listing
  if (listing.owner && listing.owner.equals(req.user._id)) {
    req.flash("error", "You cannot review your own listing!");
    return res.redirect(`/listings/${id}`);
  }

  // Check whether the user has already reviewed
  const existingReview = listing.reviews.some(
    (review) => review.author && review.author.equals(req.user._id),
  );

  if (existingReview) {
    req.flash("error", "You have already reviewed this listing!");
    return res.redirect(`/listings/${id}`);
  }

  next();
};