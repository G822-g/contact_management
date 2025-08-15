const constant = require("../constant");
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  res.status(statusCode);

  switch (statusCode) {
    case constant.Validation_Failed:
      res.json({ title: "Validation_Failed", message: err.message, stackTrace: err.stack });
      break;
    case constant.Unauthorized_Error:
      res.json({ title: "Unauthorized_Error", message: err.message, stackTrace: err.stack });
      break;
    case constant.Forbidden:
      res.json({ title: "Forbidden", message: err.message, stackTrace: err.stack });
      break;
    case constant.Not_Found:
      res.json({ title: "Not_Found", message: err.message, stackTrace: err.stack });
      break;
    case constant.ReferenceError:
      res.json({ title: "Reference_Error", message: err.message, stackTrace: err.stack });
      break;
    case constant.Server_Error:
      res.json({ title: "Server_Error", message: err.message, stackTrace: err.stack });
      break;
    default:
      res.json({ title: "Error", message: err.message || "Something went wrong", stackTrace: err.stack });
      break;
  }
};

module.exports = errorHandler;
