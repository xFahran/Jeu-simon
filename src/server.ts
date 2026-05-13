import express from "express";
import path from "path";
import bodyParser from "body-parser";
import { sessionMiddleware } from "./session";
import authRoutes from "./routes/auth.routes";
import scoreRoutes from "./routes/score.routes";
import { initDB } from "./db";

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(sessionMiddleware);

// Static files
app.use(express.static(path.join(__dirname, "../public")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/score", scoreRoutes);

// Démarrage + Init BDD
initDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
});
