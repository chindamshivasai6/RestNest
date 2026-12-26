const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");

router.get("/signup", (req, res) => {
  res.render("users/signup.ejs");
});

router.post(
  "/signup",
  wrapAsync(async (req, res) => {
    try {
      let { username, email, password } = req.body;

      const newUser = new User({ username, email });

      const registeredUser = await User.register(newUser, password);

      console.log(registeredUser.username);

      req.flash("success", "Welcome to RestNest!");
      res.redirect("/listings");
    } catch (err) {
      req.flash("error", err.message);
      res.redirect("/signup");
    }
  }),
);

router.get("/login", (req, res) => {
  res.render("users/login.ejs");
});

router.post(
  "/login",
  passport.authenticate("local", { //its a middleware which authenticates user by checking the username and password against the database and if it fails, it will redirect to the login page and flash an error message
    failureRedirect: "/login",
    failureFlash: true,
  }),
  wrapAsync(async (req, res) => {
    req.flash("success", "Welcome to RestNest!");
    res.redirect("/listings");
  }),
);

module.exports = router;
