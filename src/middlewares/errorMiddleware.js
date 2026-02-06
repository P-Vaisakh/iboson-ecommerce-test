function errorHandler(err, res) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
  
module.exports = errorHandler;