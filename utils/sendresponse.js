export default (res, { statusCode = 200, message = "sucess", data }) =>
  res.status(statusCode).json({ status: message, data });
