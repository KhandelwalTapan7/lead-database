import { Router } from "express";
import {
  listLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
} from "../controllers/lead.controller.js";

const router = Router();

router.get("/", listLeads);
router.get("/:id", getLead);
router.post("/", createLead);
router.patch("/:id", updateLead);
router.delete("/:id", deleteLead);

export default router;
