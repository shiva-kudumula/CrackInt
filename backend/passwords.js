const { randomBytes, scrypt, timingSafeEqual } = require("node:crypto");
const derive = require("node:util").promisify(scrypt);
const key = (password, salt) =>
  derive(password, salt, 64, {
    N: 131072,
    r: 8,
    p: 1,
    maxmem: 192 * 1024 * 1024,
  });

async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  return [salt, (await key(password, salt)).toString("hex")].join(":");
}

async function matches(user, password) {
  if (!user.passwordHash)
    return typeof user.password === "string" && user.password === password;
  const [salt, digest] = user.passwordHash.split(":");
  if (!salt || !digest || digest.length !== 128) return false;
  return timingSafeEqual(await key(password, salt), Buffer.from(digest, "hex"));
}
module.exports = { hashPassword, matches };
