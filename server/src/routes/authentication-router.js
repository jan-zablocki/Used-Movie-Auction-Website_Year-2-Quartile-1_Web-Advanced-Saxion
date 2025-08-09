import express from 'express';
import {login, register} from "../controllers/authentication-controller.js";
import {jsonValidation} from "../middleware/json-validation-middleware.js";
import {log} from "../middleware/logger-middleware.js";

const router = express.Router();

router.post("/login", jsonValidation, log, login);
router.post("/register", jsonValidation, log, register);

export default router;