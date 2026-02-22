import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log("inside authmiddleware")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const error = new Error("No token provided");
      error.status = 401;
      return next(error);
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request
    req.userId = decoded._id;
    req.userType = decoded.role; // donor or ngo
    console.log(req.userId, req.userType)
    next();
  } catch (err) {
    err.status = 401;
    err.message = "Invalid or expired token";
    next(err);
  }
};

export const allowDonor = (req, res, next) => {
  if (req.userType !== "donor") {
    const error = new Error("Access denied. Donors only.");
    error.status = 403;
    return next(error);
  }
  next();
};


export const allowNGO = (req, res, next) => {
  if (req.userType !== "ngo") {
    const error = new Error("Access denied. NGOs only.");
    error.status = 403;
    return next(error);
  }
  next();
};


export const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err);
  console.log(err)
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
  next();
};
