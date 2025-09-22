import { Router } from "express";
import { streamText } from "../controllers/aiController";

const router = Router()

/**
 * @route GET /api/ai/generate-stream
 * @description Initiates a streaming response that emulates LLM text
 * generation. The response will be chunks of text send with random delays.
*/
router.get("/generate-stream", streamText)

export default router
