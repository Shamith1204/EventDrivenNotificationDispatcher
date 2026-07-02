const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

const db = new sqlite3.Database("./notifications.db", (err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
    } else {
        console.log("Connected to SQLite database.");

        const schema = fs.readFileSync(
            path.join(__dirname, "schema.sql"),
            "utf8"
        );

        db.exec(schema, (err) => {
            if (err) {
                console.error("Schema creation failed:", err.message);
            } else {
                console.log("Database tables ready.");
            }
        });
    }
});

module.exports = db;