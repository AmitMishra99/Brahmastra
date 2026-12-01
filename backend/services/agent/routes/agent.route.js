import express from "express";
import multer from "../config/multer.js";
const agentRouter = express.Router();

import { agent } from "../controllers/agent.controller.js";

agentRouter.post("/chat", multer.single("file"), agent);

export default agentRouter;
