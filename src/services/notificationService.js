const queue = [];

// Add notification task to queue
function addToQueue(task) {
    queue.push(task);
    console.log(`Notification ${task.notification_id} added to queue.`);
}

// Get next task from queue
function getNextTask() {
    if (queue.length === 0) {
        return null;
    }
    return queue.shift();
}

module.exports = {
    addToQueue,
    getNextTask
};