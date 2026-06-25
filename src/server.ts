import app from './app';
import { connectDB } from './common/config/db.config';
import { env } from './common/config/env.config';

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

const startServer = async () => {
  await connectDB();

  const server = app.listen(env.PORT, () => {
    console.log(`✅ App running on port ${env.PORT} in ${env.NODE_ENV} mode...`);
  });

  // Handle unhandled rejections
  process.on('unhandledRejection', (err: any) => {
    console.log('UNHANDLED REJECTION! 💥 Shutting down...');
    console.log(err.name, err.message);
    server.close(() => {
      process.exit(1);
    });
  });
};

startServer();
