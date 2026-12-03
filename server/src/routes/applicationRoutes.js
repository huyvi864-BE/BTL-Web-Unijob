import { Router } from 'express';
import { createApplication, getMyApplications, withdrawApplication, updateApplicationStatus } from '../controllers/applicationController.js';
import { requireAuth, authorizeRoles } from '../middlewares/authMiddleware.js';
import { receiveApplicationUpload } from '../middlewares/applicationUpload.js';

const router = Router();
router.use(requireAuth);
router.post('/', authorizeRoles('student'), receiveApplicationUpload, createApplication);
router.get('/me', authorizeRoles('student'), getMyApplications);
router.delete('/:id', authorizeRoles('student'), withdrawApplication);
router.patch('/:id/status', authorizeRoles('employer'), updateApplicationStatus);
export default router;
