import { Router } from "express";
import {
  symptomCheck,
  explainTopic,
  getSymptomHistory,
} from "../controllers/ai.controller.js";

const router = Router();

router.post("/symptom-check", symptomCheck);
router.post("/explain", explainTopic);
router.get("/history", getSymptomHistory);

export default router;
