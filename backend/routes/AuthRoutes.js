const { Signup, Login, Logout } = require("../controllers/AuthController");
const { userVerification } = require("../middleware/AuthMiddleware")
const router = require("express").Router();

router.post("/signup", Signup);
router.post('/login', Login);
router.post("/logout", Logout);
// Verify user
router.get("/verify", userVerification);

module.exports = router;