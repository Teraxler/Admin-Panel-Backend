exports.setHeaders = (req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", process.env.DOMAIN);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  next();
};
