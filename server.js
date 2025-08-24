const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send('Hello from Node + Express');
});

app.get('/api/data', (req,res) => {
    res.json({message: 'This is JSON data from the server!'});
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});