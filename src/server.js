const app = require("./app");
require("./db/database"); // Initialize database and create tables
require("./services/queueWorker"); // Start background queue worker

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});