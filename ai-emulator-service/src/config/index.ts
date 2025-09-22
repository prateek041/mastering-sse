export const AI_SERVICE_PORT: number = parseInt(process.env.AI_SERVICE_PORT || '4000', 10)

export const EMULATED_TEXT_PASSAGE: string = `
In a quiet corner of the digital realm, a peculiar AI assistant embarked on a quest to master the ancient art of Server-Sent Events. It understood that to truly connect with the front-end, to whisper secrets of real-time data and stream the flowing rivers of information, SSE was its sacred scroll. With each data chunk, a new piece of the story unfolded, like a digital scribe penning tales across the network. The assistant learned to control the flow, to pause and reflect, to ensure every character reached its destination, building a bridge of continuous connection between the server's heart and the client's eager eyes. This journey, though simulated, laid the groundwork for future intelligence, where information would no longer be a static monument but a living, breathing stream.
`.trim();

export const MIN_STREAMING_CHUNK_SIZE: number = 5;
export const MAX_STREAMING_CHUNK_SIZE: number = 20;
export const MIN_STREAMING_DELAY_MS: number = 20;
export const MAX_STREAMING_DELAY_MS: number = 100;
