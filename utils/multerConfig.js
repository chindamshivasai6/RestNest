const multer = require("multer");
const ExpressError = require("./ExpressError.js");

const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,

  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },

  fileFilter: (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png"];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new ExpressError(400, "Only JPG, JPEG and PNG images are allowed!"));
    }
  },
});

module.exports = upload;
