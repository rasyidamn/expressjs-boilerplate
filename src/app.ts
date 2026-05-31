import express from "express";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import apiRoutes from "./routes/index.routes.js";
import { requestLogger } from "./middlewares/request-logger.middleware.js";

const app = express();
app.use(requestLogger)
app.use(express.json());

app.use("/api", apiRoutes);

app.use(errorMiddleware);

export default app;
