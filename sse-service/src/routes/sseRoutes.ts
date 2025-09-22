import { Router } from 'express';
import { streamEvents } from '../controllers/sseController';

const router = Router();

/**
 * @route GET /api/stream
 * @description Establishes an SSE connection to stream events to the client.
 * This acts as a gateway, fetching data from the AI service and re-streaming it.
 */
router.get('/stream', streamEvents);

export default router;
