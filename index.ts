import express from 'express';
const app = express();

// Your API paths/routes go here...

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5173;
  app.listen(PORT, () => console.log(`Local server on port ${PORT}`));
}

// CRITICAL STEP: Vercel needs you to export the app natively
export default app;
