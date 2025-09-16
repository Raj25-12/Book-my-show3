# Repository Info

- Root: c:\Users\ASUS\Book-My-Show
- Frontend: React app in front-end (react-scripts). Proxy to backend at http://localhost:8080.
- Backend: Node/Express in back-end with MongoDB (mongoose). Server on port 8080.
- Key endpoints:
  - POST /api/booking — create booking { movie, slot, seats }
  - GET /api/booking — fetch last booking
- Context state: front-end/src/Context/BsState.js provides booking state and API handlers.
- Components:
  - LastBookingDetail shows the latest booking from API
  - SelectMovie, TimeSchedule, SelectSeats to create a new booking
- Data constants in front-end/src/data.js (ES module exports)
- Start:
  - Backend: node back-end/server.js
  - Frontend: npm start in front-end