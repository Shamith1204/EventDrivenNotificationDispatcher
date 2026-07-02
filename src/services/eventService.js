const db = require("../db/database");
const { addToQueue } = require("./notificationService");

function createEventAndNotification(event_type, recipient, data) {
    return new Promise((resolve, reject) => {

        const payload = JSON.stringify(data || {});

        db.run(
            `INSERT INTO events (event_type, payload) VALUES (?, ?)`,
            [event_type, payload],
            function (err) {

                if (err) {
                    return reject(err);
                }

                const event_id = this.lastID;
                const channel = "email";
                const status = "pending";

                db.run(
                    `INSERT INTO notifications
                    (event_id, recipient, channel, status)
                    VALUES (?, ?, ?, ?)`,
                    [event_id, recipient, channel, status],
                    function (err) {

                        if (err) {
                            return reject(err);
                        }

                        const notification_id = this.lastID;

                        // Push task to background queue
                        addToQueue({
                            notification_id,
                            event_id,
                            recipient,
                            channel
                        });

                        resolve({
                            tracking_id: event_id,
                            notification_id
                        });
                    }
                );
            }
        );
    });
}

module.exports = {
    createEventAndNotification
};