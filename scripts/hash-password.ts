/**
 * Generates ADMIN_PASSWORD_HASH for the /admin login.
 * Usage: npm run hash-password -- "your long password"
 */
import bcrypt from 'bcryptjs';

const pw = process.argv[2];
if (!pw || pw.length < 12) {
  console.error('Usage: npm run hash-password -- "a password of at least 12 characters"');
  process.exit(1);
}
const hash = bcrypt.hashSync(pw, 12);
console.log('\nVercel env var (paste as is):');
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log('\n.env.local (Next.js expands $, so it is escaped here):');
console.log(`ADMIN_PASSWORD_HASH=${hash.replace(/\$/g, '\$')}\n`);
