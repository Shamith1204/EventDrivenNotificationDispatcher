const db = require("../db/database");
const { getNextTask } = require("./notificationService");

function processTask(task) {
    const delay = Math.floor(Math.random() * 501) + 500; // 500–1000ms

    setTimeout(() => {
        const failed = Math.random() < 0.1;

        if (failed) {
            db.run(
                `UPDATE notifications
                 SET status = ?, retry_count = retry_count + 1,
                     updated_at = CURRENT_TIMESTAMP
                 WHERE id = ?`,
                ["failed", task.notification_id],
                (err) => {
                    if (err) {
                        console.error("Notification update failed:", err.message);
                    } else {
                        console.log(
                            `Notification ${task.notification_id} failed.`
                        );
                    }
                }
            );
        } else {
            db.run(
                `UPDATE notifications
                 SET status = ?, updated_at = CURRENT_TIMESTAMP
                 WHERE id = ?`,
                ["completed", task.notification_id],
                (err) => {
                    if (err) {
                        console.error("Notification update failed:", err.message);
                    } else {
                        console.log(
                            `Notification ${task.notification_id} completed.`
                        );
                    }
                }
            );
        }
    }, delay);
}

// Background worker
setInterval(() => {
    const task = getNextTask();

    if (task) {
        processTask(task);
    }
}, 200);

console.log("Queue worker started.");