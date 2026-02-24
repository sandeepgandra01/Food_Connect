import multer from "multer";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "image") {
      cb(null, "uploads/");
    } 
    else if (file.fieldname === "document") {
      cb(null, "uploads/ngodocs");
    } 
    else {
      cb(null, "uploads");
    }
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

// File validation
const fileFilter = (req, file, cb) => {

  if (file.fieldname === "image") {
    const allowedImages = /jpg|jpeg|png|webp/;
    if (allowedImages.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only images allowed for food"));
    }
  }

  else if (file.fieldname === "document") {
    const allowedDocs = /pdf|jpg|jpeg|png/;
    if (allowedDocs.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF or image allowed for NGO document"));
    }
  }

};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } 
});

export default upload;