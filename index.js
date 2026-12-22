import express from "express";
import cors from 'cors'

const app = express();
app.use(cors())
const port = 3000

app.get("/hello", (req, res) => {
    res.send('Hello World!');
});

app.get('/ping', (req,res) => {
    res.json({
        status: 'ok'
    });
});

app.get('/pokemon', async (req, res) => {
    const name = req.query.name
    const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
    const response = await fetch(url);
    const data = await response.json();
    res.send(data.name)
});

app.get('/echo', (req,res) => {
    const q = req.query.q
    res.send(q);
});

app.listen(port, () => console.log(`running on http://localhost:${port}`));