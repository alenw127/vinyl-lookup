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
    if(!req.query.name){
        return res.status(400).json({error: "Query parameters are required"});
    }
    const name = req.query.name;
    const url = `https://pokeapi.co/api/v2/pokemon/${name}`;
    const response = await fetch(url);
    if (!response.ok){
        return res.status(404).json({error: "Pokemon dos not exist!"});
    }

    const data = await response.json();
    res.send(data.name); 
});

app.get('/search/artist', async (req,res) => {
    if (!req.query.name){
        return res.status(400).json({error: "query parameters are required!"});
    }
    const name = req.query.name;
    const url = `https://api.deezer.com/search/artist?q=${encodeURIComponent(name)}`
    const response = await fetch(url);
    if (!response.ok){
        return res.status(404).json({error: 'Could not get info from deezer'});
    }
    const data = await response.json();
    res.send(data.data[0].name);
});

app.get('/search/songs', async (req,res) => {
    if (!req.query.song){
        return res.status(400).json({error: "Query Parameters are required!"});
    }

    const song = req.query.song;
    // const url = deezer url with query parameter
    const response = await fetch(url);
    if (!response.ok) {
        return res.status(404).json({error: "Couldn't get info from Deezer"});
    }
    
    const data = await response.json()
    // res send songs to the user
});

app.get('/echo', (req,res) => {
    const q = req.query.q
    res.send(q);
});

app.listen(port, () => console.log(`running on http://localhost:${port}`));