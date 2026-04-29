const router = require("express").Router();
const ctrl = require("../controllers/authController");

console.log("Auth routes loaded"); // 👈 importante

router.get("/test", (req, res) => {
  res.send("AUTH OK");
});

router.post("/register", ctrl.register);
router.post("/login", ctrl.login);

module.exports = router;