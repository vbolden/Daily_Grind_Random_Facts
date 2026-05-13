// DEPENDENCIES
const express = require('express');
const app = express();
const PORT = 3000;

// PORT
app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
})