if(process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

main()
  .then(() => {
    console.log("connected db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/restnest");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

const sessionOptions = {
  secret: "thisshouldbeabettersecret!",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days after login, cookie will expire
    maxAge: 1000 * 60 * 60 * 24 * 7, //7 dayss max age of cookie
    httpOnly: true, //cookie cannot be accessed or modified by the browser
  },
};

app.get("/", (req, res) => {
  res.send("Home page");
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());// identifies users as they browse  from page to page, and keeps them logged in across requests
passport.use(new localStrategy(User.authenticate())); //authenticate method is added to the User model by passport-local-mongoose, and is used to authenticate users

passport.serializeUser(User.serializeUser()); //serializeUser method is added to the User model by passport-local-mongoose, and is used to serialize users into the session
passport.deserializeUser(User.deserializeUser()); //deserializeUser method is added to the User model by passport-local-mongoose, and is used to deserialize users from the session

app.use((req, res, next) => {
  // middleware to set flash messages in res.locals so that they can be accessed in ejs templates
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});


app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);  

app.use((req, res, next) => {
  next(new ExpressError(404, "Page Not Found!!"));
});

//error handling middleware
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong" } = err;
  // res.status(statusCode).send(message);
  res.status(statusCode).render("error.ejs", { message });
});

app.listen(8080, () => {
  console.log("listening to port 8080");
});
