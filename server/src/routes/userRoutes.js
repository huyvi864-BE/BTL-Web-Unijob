import { Router } from "express";

import {
  getMe,
  updateMe,
  getStudentProfile,
  saveStudentProfile,
  patchStudentProfile,
  deleteStudentProfile,
  getCompanyProfile,
  saveCompanyProfile,
  patchCompanyProfile,
  deleteCompanyProfile,
} from "../controllers/userController.js";
import { authorizeRoles, requireAuth } from "../middlewares/authMiddleware.js";
import { deleteAvatar, saveAvatar } from "../controllers/avatarController.js";

const router = Router();

router.use((_req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

router.use(requireAuth);
router.route("/me").get(getMe).patch(updateMe);
router.route("/me/avatar").put(saveAvatar).delete(deleteAvatar);

router
  .route("/me/student-profile")
  .all(authorizeRoles("student"))
  .get(getStudentProfile)
  .put(saveStudentProfile)
  .patch(patchStudentProfile)
  .delete(deleteStudentProfile);

router
  .route("/me/company-profile")
  .all(authorizeRoles("employer"))
  .get(getCompanyProfile)
  .put(saveCompanyProfile)
  .patch(patchCompanyProfile)
  .delete(deleteCompanyProfile);

export default router;
