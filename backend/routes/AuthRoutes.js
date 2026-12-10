const { Signup, Login, DemoLogin, Logout } = require("../controllers/AuthController");
const { userVerification } = require("../middleware/AuthMiddleware");
const router = require("express").Router();

router.post("/signup", Signup);
router.post("/login", Login);
router.post("/demo", DemoLogin);
router.post("/logout", Logout);
router.get("/verify", userVerification);

module.exports = router;
