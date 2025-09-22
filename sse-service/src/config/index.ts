export const MIDDLE_SERVICE_PORT: number = parseInt(process.env.MIDDLE_SERVICE_PORT || '3000', 10);

export const AI_EMULATOR_URL: string = process.env.AI_EMULATOR_URL || 'http://localhost:4000/api/ai/generate-stream';
