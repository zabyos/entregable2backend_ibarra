const express = require("express");
const CartManager = require("../managers/CartManager");

const router = express.Router();
const manager = new CartManager("./src/data/carts.json");

router.post("/", async (req, res) => {
  const cart = await manager.createCart();
  res.status(201).json(cart);
});

router.get("/:cid", async (req, res) => {
  const cart = await manager.getCartById(req.params.cid);

  if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

  res.json(cart.products);
});

router.post("/:cid/product/:pid", async (req, res) => {
  const updatedCart = await manager.addProductToCart(
    req.params.cid,
    req.params.pid
  );

  if (!updatedCart)
    return res.status(404).json({ error: "Carrito no encontrado" });

  res.json(updatedCart);
});

module.exports = router;
