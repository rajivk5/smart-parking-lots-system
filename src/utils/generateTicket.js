const crypto = require("crypto");

const generateTicket = () => {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `PKG-${date}-${suffix}`;
};

module.exports = generateTicket;
