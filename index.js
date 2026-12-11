import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./model/Product.js";

dotenv.config();

//avoids blocking the IP. It reset the IP = dns(domain name server)
import dns from "node:dns/promises";
dns.setServers(["1.1.1.1","8.8.8.8"]);

const app = express();
app.use(express.json());

app.post("/products", async (req, res) => {
  try {
    const newProductFields = req.body;
    const newProduct = new Product(newProductFields);
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Error creating product", error: error });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await Product.findOneAndDelete({ id });
    res.status(200).send({ message: "Delete" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product" });
  }
});
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProductFields = req.body;
    const updatedProduct = await Product.findOneAndUpdate(
      { id },
      updatedProductFields,
      { new: true },
    );
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Error updating product" });
  }
});
// Get all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// Get a single product by id
app.get("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findOne({ id });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Error fetching product" });
  }
});


mongoose
  .connect(process.env.MONGODB_URI) // Make sure this matches the exact variable name in your .env file
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));
