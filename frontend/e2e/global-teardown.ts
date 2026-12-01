// After the tests: delete the test user, their sessions and their cards
import { MongoClient } from "mongodb";
import { TEST_USER_EMAIL } from "./global-setup.ts";

export default async function globalTeardown() {
  process.loadEnvFile(".env.e2e");
  const client = new MongoClient(process.env.MONGODB_URI!);
  const db = client.db();

  const user = await db.collection("user").findOne({ email: TEST_USER_EMAIL });
  if (user) {
    await db.collection("session").deleteMany({ userId: user._id });
    await db.collection("account").deleteMany({ userId: user._id });
    await db.collection("cards").deleteMany({ owner: user._id.toString() });
    await db.collection("user").deleteOne({ _id: user._id });
  }

  await client.close();
}
