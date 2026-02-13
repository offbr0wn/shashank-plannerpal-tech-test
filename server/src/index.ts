import express from "express";
import cors from "cors";
import { DB } from "./db";
import { getAllCars } from "./getCars";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/cars", async (_req, res) => {
  // Gets search query from request 
  // Passes search query to getAllCars function
  // Returns all cars if no search query is provided
  // Returns filtered cars if search query is provided
  // Returns error if search query is invalid or database connections fails

  try {
    const search = _req.query.search;
    // console.log(search);
    const getData = await DB.getAllCars(search?.toString() ?? "");
    res.status(200).json(getData);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch cars" });
  }
});

app.get("/api/cars/:id", async (req, res) => {
  const car = await DB.getCarById(req.params.id);

  if (!car) {
    res.status(404).json({ error: "Car not found" });
    return;
  }

  res.json({ id: req.params.id, ...car });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
