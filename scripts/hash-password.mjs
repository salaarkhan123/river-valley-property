// Usage: npm run hash-password -- "your-password"
import bcrypt from "bcryptjs";

const password = process.argv[2];
if (!password || password.length < 10) {
  console.error('Pass a password of at least 10 characters: npm run hash-password -- "your-password"');
  process.exit(1);
}
const hash = await bcrypt.hash(password, 12);
// Base64 so the "$" characters survive .env files.
console.log(Buffer.from(hash, "utf8").toString("base64"));
