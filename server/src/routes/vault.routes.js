import { Router } from "express";
import auth from "../middlewares/auth.js";
import {
  addVaultRecord,
  getVaultRecords,
  deleteVaultRecord,
} from "../controllers/vault.controller.js";

const router = Router();

// All vault routes are strictly protected by JWT auth
router.use(auth);

router.post("/", addVaultRecord);
router.get("/", getVaultRecords);
router.delete("/:id", deleteVaultRecord);

export default router;
