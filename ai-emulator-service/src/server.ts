import app from './app';
import { AI_SERVICE_PORT } from './config';

/**
 * Start the Server
 * This is the main entry point of our application.
 * It takes the configured Express app and starts listening on the specified port.
 */
try {
  app.listen(AI_SERVICE_PORT, () => {
    console.log('----------------------------------------------------');
    console.log(`AI Emulator Service is running successfully!`);
    console.log(`   Listening on port: ${AI_SERVICE_PORT}`);
    console.log('----------------------------------------------------');
    console.log('To test the streaming endpoint, run this command in your terminal:');
    console.log(`curl http://localhost:${AI_SERVICE_PORT}/api/ai/generate-stream`);
    console.log('----------------------------------------------------');
  });
} catch (error) {
  console.error('Failed to start the AI Emulator Service:', error);
  process.exit(1);
}
