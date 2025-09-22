import type { Request, Response } from "express"
import { EMULATED_TEXT_PASSAGE, MAX_STREAMING_CHUNK_SIZE, MAX_STREAMING_DELAY_MS, MIN_STREAMING_CHUNK_SIZE, MIN_STREAMING_DELAY_MS } from "../config"

/**
 * Helper function to generate random integer between min
  * and max (inclusive).
*/
const getRandomInt = (min: number, max: number): number => {
  min = Math.ceil((min))
  max = Math.floor((max))

  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * Express controller function to stream the emulated AI text. It sends
 * the chunks of the text with random sizes and random delays.
*/
export const streamText = async (req: Request, res: Response): Promise<void> => {
  // First we set appropriate headers for streaming.
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader("Connection", 'keep-alive');

  console.log("Client connected for AI text streaming.");

  const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

  let currentIndex = 0;

  try {
    while (currentIndex < EMULATED_TEXT_PASSAGE.length) {
      // Determine random chunk size
      const chunkSize = getRandomInt(MIN_STREAMING_CHUNK_SIZE, MAX_STREAMING_CHUNK_SIZE);
      const endIndex = Math.min(currentIndex + chunkSize, EMULATED_TEXT_PASSAGE.length);
      const chunk = EMULATED_TEXT_PASSAGE.substring(currentIndex, endIndex);

      // Determine random delay
      const streamDelay = getRandomInt(MIN_STREAMING_DELAY_MS, MAX_STREAMING_DELAY_MS);

      // Send the chunk
      res.write(chunk);
      console.log(`Sent chunk (size: ${chunk.length}, delay: ${streamDelay}ms): "${chunk.substring(0, 30)}..."`); // Log first 30 chars

      currentIndex = endIndex;

      // Wait for the random delay
      await delay(streamDelay);

      // Check if the client has disconnected before sending the next chunk
      if (res.writableEnded) {
        console.log('Client disconnected during streaming.');
        break;
      }
    }
  } catch (error) {
    console.error('Error during AI text streaming:', error);
  } finally {
    // Ensure the response is ended if it hasn't been already
    if (!res.writableEnded) {
      res.end();
      console.log('AI text streaming finished and response ended.');
    } else {
      console.log('AI text streaming finished. Response already ended by client disconnect.');
    }
  }
}
