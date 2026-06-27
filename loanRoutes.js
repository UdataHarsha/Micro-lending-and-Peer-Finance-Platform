const express = require("express");

const router = express.Router();

const {
createLoan,
getLoans,
updateLoan
} = require("../controllers/loanController");

router.post("/", createLoan);

router.get("/", getLoans);
router.put("/:id",updateLoan);

module.exports = router;