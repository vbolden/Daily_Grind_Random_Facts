// DEPENDENCIES
const express = require('express');
const app = express();
const PORT = 3000;

// ROUTES
app.get("/", (req, res) => {
    res.send("Test Route")
})

// PORT
app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
})