import express from "express";
import { products } from "./data/products";

const app = express();
const PORT = 3000;

// Konfiguracja EJS
app.set("view engine", "ejs");
app.set("views", "./views");

// Pliki CSS i obrazy
app.use(express.static("public"));

// Obsługa formularzy
app.use(express.urlencoded({ extended: true }));

// Strona główna
app.get("/", (req, res) => {
    res.render("index", {
        products: products,
        search: ""
    });
});

// Wyszukiwanie produktów
app.get("/search", (req, res) => {
    const search = String(req.query.q || "").toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search)
    );

    res.render("index", {
        products: filteredProducts,
        search: search
    });
});

// Szczegóły produktu
app.get("/product/:id", (req, res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).send("Nie znaleziono produktu");
    }

    res.render("product", { product });
});

app.listen(PORT, () => {
    console.log(`Sklep działa na http://localhost:${PORT}`);
});