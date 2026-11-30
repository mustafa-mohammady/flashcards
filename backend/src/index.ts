import { app } from "./app";

const PORT = Number(process.env.PORT ?? 3008);

app.listen(PORT, (error?: Error) => {
  if (error) {
    console.error(`Failed to start server on port ${PORT}:`, error.message);
    process.exit(1);
  }
  console.log(`Server is running on port ${PORT}`);
});
