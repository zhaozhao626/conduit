const express = require("express");
const router = express.Router();
const verifyToken = require("../middleware/authentication");
const { getProfile, followToggler, draftArticles } = require("../controllers/profiles");

//? Draft Articles (must be before /:username to avoid conflict)
router.get("/:username/drafts", verifyToken, draftArticles);

//? Profile
router.get("/:username", verifyToken, getProfile);

//* Follow Profile
router.post("/:username/follow", verifyToken, followToggler);

//* Unfollow Profile
router.delete("/:username/follow", verifyToken, followToggler);

module.exports = router;
