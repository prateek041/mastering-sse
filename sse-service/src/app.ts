import express, { type Express } from 'express';
import cors from 'cors';
import sseRoutes from './routes/sseRoutes';

const app: Express = express();

// CORS (Cross-Origin Resource Sharing)
// This is essential for allowing our React frontend (on a different domain/port)
// to connect to this SSE endpoint.
app.use(cors());

app.use(express.json());

app.use('/api', sseRoutes);

export default app;
