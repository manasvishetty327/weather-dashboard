const errorHandler = (err, req, res, next) => {
  console.error('❌ Error:', err.message);

  if (err.response) {
    const status = err.response.status || 500;
    const message = err.response.data?.message || err.message;

    if (status === 404) {
      return res.status(404).json({
        error: 'City not found',
        message: 'Please check the city name and try again',
      });
    }

    if (status === 401) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid API key',
      });
    }

    if (status === 429) {
      return res.status(429).json({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
      });
    }

    return res.status(status).json({
      error: 'Weather API Error',
      message,
    });
  }

  if (err.code === 'ENOTFOUND') {
    return res.status(503).json({
      error: 'Service unavailable',
      message: 'Cannot reach weather service. Please try again later.',
    });
  }

  res.status(500).json({
    error: 'Internal server error',
    message: err.message || 'Something went wrong',
  });
};

module.exports = errorHandler;
