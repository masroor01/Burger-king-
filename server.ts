import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON
  app.use(express.json());

  // Mock API for Menu Items
  app.get("/api/menu", (req, res) => {
    res.json([
      {
        id: "whopper",
        name: "Whopper",
        category: "Burgers",
        price: 6.99,
        calories: 660,
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=2072&auto=format&fit=crop",
        description: "The classic flame-grilled Whopper burger with all the fixings."
      },
      {
        id: "chicken-fries",
        name: "Chicken Fries",
        category: "Chicken",
        price: 4.50,
        calories: 320,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=2073&auto=format&fit=crop",
        description: "Crispy, white meat chicken fries, breaded with savory spices."
      },
      {
        id: "fries",
        name: "French Fries",
        category: "Sides",
        price: 2.99,
        calories: 380,
        image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?q=80&w=2050&auto=format&fit=crop",
        description: "Golden brown, hot and crispy french fries."
      },
      {
        id: "hersheys-pie",
        name: "Hershey's Sundae Pie",
        category: "Desserts",
        price: 3.25,
        calories: 310,
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1964&auto=format&fit=crop",
        description: "A crunchy chocolate crust with vanilla and chocolate fillings."
      }
    ]);
  });

  // Newsletter Subscription API
  app.post("/api/subscribe", (req, res) => {
    const { email } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });
    console.log(`Subscribed: ${email}`);
    res.json({ message: "Welcome to the Flame-Grilled family!" });
  });

  // Store Locator API
  app.get("/api/stores", (req, res) => {
    res.json([
      { id: 1, name: "BK Downtown", lat: 40.7128, lng: -74.006, address: "123 Main St, New York" },
      { id: 2, name: "BK Brooklyn", lat: 40.6782, lng: -73.9442, address: "456 Side St, Brooklyn" }
    ]);
  });

  // Order API
  app.post("/api/order", (req, res) => {
    const { items, storeId } = req.body;
    const orderId = `BK-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    res.json({ orderId, status: "pending", message: "Order received. Preparing the flame!" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
