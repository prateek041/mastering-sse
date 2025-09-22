import app from './app';
import { MIDDLE_SERVICE_PORT } from './config';

try {
  app.listen(MIDDLE_SERVICE_PORT, () => {
    console.log('----------------------------------------------------');
    console.log(`SSE Middle Service is running successfully!`);
    console.log(`   Listening on port: ${MIDDLE_SERVICE_PORT}`);
    console.log('----------------------------------------------------');
    console.log('To test the SSE endpoint, run this command in your terminal:');
    console.log(`curl -N http://localhost:${MIDDLE_SERVICE_PORT}/api/stream`);
    console.log('----------------------------------------------------');
  });
} catch (error) {
  console.error('Failed to start the SSE Middle Service:', error);
  process.exit(1);
}
