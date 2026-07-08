// Custom error class for API responses
class ApiError extends Error {

  // Create an error with an HTTP status code and message
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
  }

}

module.exports = ApiError;