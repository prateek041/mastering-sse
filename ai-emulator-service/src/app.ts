import express, { type Express } from "express";
import aiRoutes from "./routes/aiRoutes"

const app: Express = express();

app.use(express.json());

app.use('/api/ai', aiRoutes)

export default app;
