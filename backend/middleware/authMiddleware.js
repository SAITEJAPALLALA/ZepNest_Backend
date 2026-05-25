const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  try {
    const token = req.cookies.token;
    console.log("Token",token);
    console.log("HEADERS:");
    console.log(req.headers);

    console.log("RAW COOKIE HEADER:");
    console.log(req.headers.cookie);

    console.log("PARSED COOKIES:");
    console.log(req.cookies);
    if (!token) {
      
      return res.status(401).json({ message: 'Not authorized, no token' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Token expired, please login again' });
    }
    return res.status(401).json({ message: 'Not authorized, invalid token' });
  }
};

module.exports = { protect };
