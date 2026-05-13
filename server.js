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

    } catch (error) {

    }
});

// PORT
app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
});