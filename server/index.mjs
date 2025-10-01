import express from 'express';


const app = express();
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log('Server started');
});

app.use(express.static("dist"));

const items = [{
    "name": "Laptop",
    "price": 1400,
}, {
    "name": "Phone",
    "price": 1200,
}];

app.get("/api/items", (req, res) => {
    res.send(items);
});