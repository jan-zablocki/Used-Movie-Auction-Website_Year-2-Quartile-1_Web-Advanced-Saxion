import express from "express";
import {isAdmin} from "../middleware/login-validation-middleware.js";
import {log} from "../middleware/logger-middleware.js";
import {jsonValidation} from "../middleware/json-validation-middleware.js";
import {putRole} from "../controllers/role-controller.js";

const router = express.Router();

router.put("/:username", isAdmin, jsonValidation, log, putRole);

export default router;