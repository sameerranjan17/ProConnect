import { Router } from "express";
import {
  register,
  login,
  uploadProfilePicture,
  updateUserProfile,
  getUserAndProfile,
  updateProfileData,
  getAllUserProfile,
  downloadProfile,
  sendConnectionRequest,
  getMyConnectionsRequests,
  whatAreMyConnections,
  acceptConnectionRequest,
  getUserProfileAndUserBasedOnUsername,
} from "../controllers/user.controller.js";

import multer from "multer";
import path from "path";

const router = Router();

// ================= MULTER =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage: storage });

// ================= USER / PROFILE =================
router
  .route("/update_profile_picture")
  .post(upload.single("profile_picture"), uploadProfilePicture);

  router.route('/register').post(register);
  router.route('/login').post(login)

router.route("/user_update").post(updateUserProfile);

// ================= GET DATA (Changed to POST to support Token in Body) =================
router.route("/get_user_and_profile").post(getUserAndProfile);
router.route("/update_profile_data").post(updateProfileData);


// Match your .http file (you had /user/get_all_users as a POST there)
router.route("/get_all_users").get( getAllUserProfile);

// ================= PDF =================
// Usually GET because it's a link/download
router.route("/download_resume").get(downloadProfile);

// ================= CONNECTION =================
router.route("/send_connection_request").post(sendConnectionRequest);
router.route("/getConnectionRequests").get(getMyConnectionsRequests);
router.route("/user_connection_request").get(whatAreMyConnections);
router.route("/accept_connection_request").post(acceptConnectionRequest);

export default router;
