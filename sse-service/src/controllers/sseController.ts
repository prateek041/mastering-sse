import type { Request, Response } from "express";
import { AI_EMULATOR_URL } from "../config";

export const streamEvents = async (req: Request, res: Response): Promise<void> => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders(); // Flush the headers to establish the connection immediately

  console.log('Client connected for SSE stream.');

  // AbortController to cancel the fetch request if the client disconnects.
  const abortController = new AbortController()

  try {
    const aiServiceResponse = await fetch(AI_EMULATOR_URL, { signal: abortController.signal })

    if (!aiServiceResponse.ok) {
      throw new Error(`AI Service responded with status: ${aiServiceResponse.status}`)
    }

    if (!aiServiceResponse.body) {
      throw new Error('AI Service response has no body.')
    }

    const decoder = new TextDecoder();

    // There are no errors, so let's process the response stream. The body
    // is a ReadableStream that we can iterate over.
    for await (const chunk of aiServiceResponse.body) {
      const textChunk = decoder.decode(chunk);

      // A double newline is the required delimiter that signals the end of an event.
      const sseFormattedMessage = `data: ${JSON.stringify({ text: textChunk })}\n\n`;
      res.write(sseFormattedMessage)
    }
  } catch (error: any) {
    if (error.name === 'AbortError') {
      console.log("Request to AI service was aborted (client likely disconnected")
    } else {
      console.error('Error proxying SSE stream:', error);
      const errorMessage = `data: ${JSON.stringify({ error: 'Failed to fetch from AI service.' })}\n\n`;
      res.write(errorMessage);
    }
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
    console.log('Client SSE stream finished or disconnected.');
  }

  // Listen for the client to close the connection.
  req.on('close', () => {
    abortController.abort();
    console.log("Client disconnected, Aborting fetch to AI service")
  })

}
