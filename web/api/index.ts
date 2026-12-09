import app from "../server/app.js";

// Vercel's Node.js runtime owns the listener; importing this handler opens none.
export default {
  fetch(request: Request) {
    return app.fetch(request);
  },
};
