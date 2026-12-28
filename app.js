if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
  require("node:dns").setServers(["8.8.8.8", "8.8.4.4"]);
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

async function main() {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/restnest",
  );
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

if (process.env.NODE_ENV === "production") {
  if (!process.env.SESSION_SECRET || !process.env.MONGODB_URI)
    throw new Error("Set SESSION_SECRET and MONGODB_URI in production");
  app.set("trust proxy", 1);
}
const store = MongoStore.create({
  mongoUrl: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/restnest",
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.error("Session store error:", err.message);
});

const sessionOptions = {
  store,
  secret: process.env.SESSION_SECRET || "local-development-only-change-me",
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
  },
};

app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session()); // identifies users as they browse  from page to page, and keeps them logged in across requests
passport.use(new localStrategy(User.authenticate())); //authenticate method is added to the User model by passport-local-mongoose, and is used to authenticate users

passport.serializeUser(User.serializeUser()); //serializeUser method is added to the User model by passport-local-mongoose, and is used to serialize users into the session
passport.deserializeUser(User.deserializeUser()); //deserializeUser method is added to the User model by passport-local-mongoose, and is used to deserialize users from the session

app.use((req, res, next) => {
  // middleware to set flash messages in res.locals so that they can be accessed in ejs templates
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  res.locals.listingCategories = require("./utils/categories");
  res.locals.searchQuery =
    typeof req.query.q === "string" ? req.query.q.slice(0, 120) : "";
  res.locals.activeCategory =
    typeof req.query.category === "string" ? req.query.category : "";
  res.locals.activeSort =
    typeof req.query.sort === "string" ? req.query.sort : "";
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

  if (statusCode >= 500) {
    console.error(err);

    if (process.env.NODE_ENV === "production") {
      message = "Something went wrong. Please try again later.";
    }
  }

  res.status(statusCode).render("error.ejs", { message });
});

main()
  .then(() => {
    app.listen(process.env.PORT || 8080, () =>
      console.log("RestNest listening"),
    );
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exitCode = 1;
  });
