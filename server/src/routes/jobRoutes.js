import express from 'express';
import {
  getAllJobs,
  getMyJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} from '../controllers/jobController.js';
import { validateJobInput } from '../validators/jobValidator.js';
import { requireAuth, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getAllJobs);
router.get('/employer/me', requireAuth, authorizeRoles('employer'), getMyJobs);
import { getJobApplications } from '../controllers/applicationController.js';
router.get('/:jobId/applications', requireAuth, authorizeRoles('employer'), getJobApplications,);
router.get('/:id', getJobById);
router.post('/', requireAuth, authorizeRoles('employer'), validateJobInput, createJob);
router.put('/:id', requireAuth, authorizeRoles('employer'), validateJobInput, updateJob);
router.delete('/:id', requireAuth, authorizeRoles('employer'), deleteJob);

export default router;