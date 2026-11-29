import User, { toPublicUser } from '../models/User.js';
import { HttpError } from '../middlewares/errorMiddleware.js';
import { parseBody } from '../validators/authValidator.js';
import { avatarSchema } from '../validators/avatarValidator.js';

async function setAvatar(userId, avatarUrl, res) {
  const user = await User.findByIdAndUpdate(userId, { $set: { avatarUrl } }, { new: true, runValidators: true });
  if (!user) throw new HttpError(404, 'NOT_FOUND', 'Tài khoản không còn tồn tại.');
  res.json({ user: toPublicUser(user) });
}

export async function saveAvatar(req, res) {
  const { avatarUrl } = parseBody(avatarSchema, req.body);
  await setAvatar(req.user.id, avatarUrl, res);
}

export async function deleteAvatar(req, res) {
  await setAvatar(req.user.id, '', res);
}
