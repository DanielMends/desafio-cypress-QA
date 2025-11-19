module.exports = (on, config) => {
  // Permite HTTPS inseguro
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  return config;
};