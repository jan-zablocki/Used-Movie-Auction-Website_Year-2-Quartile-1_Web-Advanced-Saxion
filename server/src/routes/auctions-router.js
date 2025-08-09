import express from "express";

import {deleteAuction, getAllAuctions, getAuction, postAuction, putAuction} from "../controllers/auction-controller.js";
import {isAdmin} from "../middleware/login-validation-middleware.js";
import {jsonValidation} from "../middleware/json-validation-middleware.js";
import {log} from "../middleware/logger-middleware.js";

const router = express.Router();

router.get("/", getAllAuctions);
router.get("/:auctionID", getAuction);
router.post("/", isAdmin, jsonValidation, log, postAuction);
router.put("/:auctionID", isAdmin, jsonValidation, log, putAuction);
router.delete("/:auctionID", isAdmin, jsonValidation, log, deleteAuction);

export default router;