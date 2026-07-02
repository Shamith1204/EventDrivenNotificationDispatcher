# Event Driven Notification Dispatcher

## Overview

This project is a lightweight asynchronous notification system built using Express.js, Node.js and SQLite.

When an event is received:

1. Event is stored in SQLite.
2. Notification is created with pending status.
3. Notification is pushed into an in-memory queue.
4. API immediately returns HTTP 202 Accepted.
5. Background worker processes the notification asynchronously.

---

## Tech Stack

- Node.js
- Express.js
- SQLite
- sqlite3
- Native JavaScript Queue

---

## Installation

```bash
npm install
```

---

## Run

```bash
node src/server.js
```

---

## API

POST

```
/api/v1/events
```

Sample Request

```json
{
  "event_type":"order_placed",
  "recipient":"user@example.com",
  "data":{
    "order_id":101
  }
}
```

Sample Response

```json
{
  "message":"Event accepted for processing",
  "tracking_id":1,
  "notification_id":1,
  "status":"pending"
}
```

---

## Queue

The notification is added to an in-memory queue.

A background worker continuously checks the queue.

The notification is processed asynchronously using a random delay between 500ms and 1000ms.

A 10% failure rate is simulated.

The notification status is updated to either:

- completed
- failed

---

## Assumptions

- Default notification channel is email.
- Queue is stored in memory.
- SQLite database is created automatically.