import express from "express";
import { Server } from "socket.io";
import handlebars from "express-handlebars";
import ProductManager from "./managers/ProductManager.js";

const app = express();
const PORT = 8080;

const productManager = new ProductManager("./src/data/products.json");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views");

app.get("/realtimeproducts", async (req, res) => {
  const products = await productManager.getProducts();
  res.render("realTimeProducts", { products });
});

const httpServer = app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

const io = new Server(httpServer);

io.on("connection", async socket => {
  console.log("Cliente conectado");

  socket.emit("products", await productManager.getProducts());

  socket.on("addProduct", async product => {
    const updated = await productManager.addProduct(product);
    io.emit("products", updated);
  });

  socket.on("deleteProduct", async id => {
    const updated = await productManager.deleteProduct(id);
    io.emit("products", updated);
  });
});
