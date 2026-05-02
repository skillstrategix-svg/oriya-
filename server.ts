import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // Request Logging
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    if (req.method === 'POST') {
      console.log('Body:', JSON.stringify(req.body).substring(0, 500));
    }
    next();
  });

  // API Route: Create WooCommerce Order
  // Use a more permissive matching pattern to handle potential trailing slashes
  app.post(["/api/create-order", "/api/create-order/"], async (req, res) => {
    console.log(`[API] Received order request at ${req.url}`);
    const { name, phone, address, totalPrice, items, deliveryCharge, quantity, size } = req.body;
    
    if (!name || !phone || !address) {
      console.warn("[API] Missing required fields in request body");
      return res.status(400).json({ error: "Missing required customer information (name, phone, or address)." });
    }

    console.log(`[API] Processing order for ${name} - Total: ${totalPrice}`);

    const WC_URL = "https://oriyalifestyles.com";
    const CONSUMER_KEY = "ck_846f5e54ae3d9b0c5ff4db223f844d0b77b0d3f1";
    const CONSUMER_SECRET = "cs_0eabd0f3362c27b33bcfeb841a1efdb07e34c834";

    if (!WC_URL || !CONSUMER_KEY || !CONSUMER_SECRET) {
      return res.status(500).json({ 
        error: "WooCommerce API keys are not configured in the server." 
      });
    }

    try {
      const orderData = {
        payment_method: "cod",
        payment_method_title: "Cash on Delivery",
        set_paid: false,
        billing: {
          first_name: name,
          address_1: address,
          phone: phone,
          country: "BD"
        },
        shipping: {
          first_name: name,
          address_1: address,
          phone: phone,
          country: "BD"
        },
        line_items: [
          {
            product_id: 12873,
            name: `Oriya LifeStyle - Old Money Polo (${quantity} Pcs / Size: ${size})`,
            quantity: 1,
            total: items.toString()
          }
        ],
        shipping_lines: [
          {
            method_id: "flat_rate",
            method_title: "Delivery Charge",
            total: deliveryCharge.toString()
          }
        ],
        customer_note: `Phone: ${phone} | Quantity: ${quantity} | Size: ${size} | Location: ${deliveryCharge === 60 ? 'Inside Dhaka' : 'Outside Dhaka'}`
      };

      const response = await axios.post(
        `${WC_URL}/wp-json/wc/v3/orders`,
        orderData,
        {
          auth: {
            username: CONSUMER_KEY,
            password: CONSUMER_SECRET
          }
        }
      );

      res.status(201).json(response.data);
    } catch (error: any) {
      console.error("WC Order Error:", error.response?.data || error.message);
      res.status(error.response?.status || 500).json({ 
        error: "Failed to create order in WooCommerce.",
        details: error.response?.data,
        message: error.message
      });
    }
  });

  // API 404 Fallback - Ensure all non-matched /api requests return JSON
  app.all("/api/*", (req, res) => {
    console.log(`Unmatched API request: ${req.method} ${req.url}`);
    res.status(404).json({ error: `API endpoint ${req.method} ${req.url} not found` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode");
    const distPath = path.resolve(__dirname, "dist");
    
    // Standard static serving
    app.use(express.static(distPath));
    
    // Explicit /assets prefix support just in case
    app.use("/assets", express.static(path.join(distPath, "assets")));

    // SPA fallback
    app.get("*", (req, res) => {
      // If it's a request for a missing asset (has an extension), don't return index.html
      if (req.url.includes('.') && !req.url.endsWith('.html')) {
        return res.status(404).send("Asset not found");
      }
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
