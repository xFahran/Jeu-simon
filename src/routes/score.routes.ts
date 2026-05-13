import { Router } from "express";
import { ScoreController } from "../controllers/score.controller";
import { asyncHandler } from "../utils/asyncHandler";

const router = Router();

router.get("/best", asyncHandler(ScoreController.getBestScore));
router.post("/save", asyncHandler(ScoreController.saveScore));

export default router;
