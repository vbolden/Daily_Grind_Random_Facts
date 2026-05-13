// DEPENDENCIES
const express = require('express');
const app = express();
const axios = require('axios');
const PORT = 3000;

// ROUTES
app.get("/", (req, res) => {
    res.send("Test Route");
});

app.get("/api/fun-fact", async (req, res) => {
    try {
        const response = await axios.get("https://uselessfacts.jsph.pl/api/v2/facts/random");

        const textData = {
            fact: response.data.text,
        };

        res.json(textData);
    } catch (error) {
        if (error.response) {
            console.error('API Error:', error.response.status, error.response.data);
            res.status(error.response.status).json({ message: 'Error fetching data from external API.' });
        } else {
            console.error('Network Error:', error.message);
            res.status(500).json({ message: 'A network error occurred.' });
        }
    }
});

// PORT
app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
});