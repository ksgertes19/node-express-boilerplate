import { Request, Response } from "express";
import { Product } from "../models/product.model.js";

export const getProducts = async (req: Request, res: Response) => {
  const products = await Product.find();
  res.json(products);
}

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, category, price } = req.body;
    const product = new Product({ name, category, price });
    await product.save()
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: "Product creation failed" });
  }
}