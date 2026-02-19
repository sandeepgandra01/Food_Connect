import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    console.log("inside adminauthentication")
    const token = req.headers.authorization?.split(" ")[1];
    console.log(req.headers)
    console.log(token)
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log(decoded)
    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    req.adminId = decoded.id;
    next();
  } catch (err) {
    console.log(err.message)
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default adminAuth;
