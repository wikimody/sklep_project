import express from "express";

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Witaj w naszym sklepie!");
});

app.listen(3000, () => {
    console.log("Serwer działa na http://localhost:3000");
});