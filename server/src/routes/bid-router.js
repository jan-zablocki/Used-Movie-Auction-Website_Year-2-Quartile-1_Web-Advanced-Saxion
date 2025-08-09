import express from "express";
import {getAuctionBids, getUserBids, postBid} from "../controllers/bid-controller.js";
import {jsonValidation} from "../middleware/json-validation-middleware.js";
import {log} from "../middleware/logger-middleware.js";

const router = express.Router();

router.get("/user", getUserBids);
router.get("/auction/:auctionID", getAuctionBids);
router.post("/auction/:auctionID", jsonValidation, log, postBid);

export default router;