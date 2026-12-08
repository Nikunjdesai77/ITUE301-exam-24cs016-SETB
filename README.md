# MediSlot Clinic Appointment Booking System (ITUE301 - Set B)

A basic full-stack clinic appointment booking system built with React (Vite), Express.js, and MongoDB (Mongoose).

## MongoDB Setup
1. Start local MongoDB (accessible via MongoDB Compass at `mongodb://127.0.0.1:27017`).
2. Create `backend/.env` based on `.env.example`:
   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/medislot
   JWT_SECRET=medislot_super_secret_key_2026
   PORT=5000
   ```
3. Seed initial doctors and sample users:
   ```bash
   cd backend
   npm install
   node seed.js
   ```
   Seeded accounts (password: `123456`):
   - Patient: `patient@medislot.com`
   - Doctor: `doctor@medislot.com`

## Running the Backend
```bash
cd backend
npm start
# or: node server.js
```
The API runs on `http://localhost:5000/api/v1`.

## Running the Frontend
1. Create `frontend/.env` based on `frontend/.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```
2. Start the Vite dev server:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

---

## Task 2: Lazy Loading Bundle Size Measurement
| Build Stage | Main JS Bundle (`dist/assets/index-*.js`) | Separate `DoctorPanel` Chunk |
|---|---|---|
| Before lazy loading | `175.95 kB` (gzip: `56.93 kB`) | None (bundled in main) |
| After lazy loading (`React.lazy` + `Suspense`) | `176.82 kB` (gzip: `57.37 kB`) | `DoctorPanel-SjzPSuKt.js` (`0.41 kB`, gzip: `0.32 kB`) |

---

## Task 3: Richardson Maturity Model
This API reaches **Level 2** of the Richardson Maturity Model. It uses distinct resource-based URIs (`/api/v1/doctors`, `/api/v1/appointments`, `/api/v1/appointments/:id/cancel`) and proper HTTP verbs (`GET`, `POST`, `PATCH`) along with meaningful HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing HATEOAS hypermedia links (Level 3).

---

## Task 5(b): Cache Response-Time Evidence (`GET /api/v1/doctors`)
| Trial | `X-Cache: MISS` (ms) | `X-Cache: HIT` (ms) |
|---|---|---|
| 1 | 87 | 19 |
| 2 | 22 | 19 |
| 3 | 23 | 20 |
| **Average** | **44.0 ms** | **19.3 ms** |

Cache hits are noticeably faster than cache misses because `node-cache` serves the doctor list directly from in-memory RAM instead of querying MongoDB over the network/disk.

---

## Task 5(d): Scaling Analysis (3 Instances Behind a Load Balancer)
With 3 backend instances behind a load balancer, `node-cache` becomes inconsistent because each instance holds its own separate in-memory cache (invalidating on one instance leaves stale data on the other two), so it should be replaced with a shared **Redis** cache. Similarly, an in-process `EventEmitter` only runs listeners on the instance that received the request and loses events if that instance crashes, so it should be replaced with a distributed message broker or queue like **BullMQ / Redis** or **RabbitMQ**. For the slot-clash check, two concurrent `findOne` + `create` requests on different instances can both pass before either saves (race condition), so we should enforce a **partial unique index** in MongoDB on `{ doctorId: 1, date: 1, timeSlot: 1 }` where `status: { $ne: 'cancelled' }` (or use a MongoDB transaction/distributed lock). Overall, keeping each instance **stateless** by moving cache, queues, and concurrency locks into shared external stores ensures any instance can safely handle any request.
