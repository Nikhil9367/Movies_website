// Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error(err.stack)

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation error',
      errors: err.errors
    })
  }

  if (err.name === 'MongoError' && err.code === 11000) {
    return res.status(400).json({
      message: 'Duplicate field value entered'
    })
  }

  res.status(err.status || 500).json({
    message: err.message || 'Internal server error'
  })
}

export default errorHandler
