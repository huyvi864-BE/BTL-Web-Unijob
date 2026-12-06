import { mkdir, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { HttpError } from './errorMiddleware.js';

const uploadDirectory = fileURLToPath(new URL('../../uploads/', import.meta.url));
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);

function parseMultipart(buffer, boundary) {
  const marker = Buffer.from(`--${boundary}`);
  const fields = {};
  let file = null;
  let cursor = 0;

  while (true) {
    const start = buffer.indexOf(marker, cursor);
    if (start < 0) break;
    const partStart = start + marker.length;
    if (buffer.subarray(partStart, partStart + 2).toString() === '--') break;
    let contentStart = partStart + 2;
    const headerEnd = buffer.indexOf(Buffer.from('\r\n\r\n'), contentStart);
    if (headerEnd < 0) throw new HttpError(400, 'INVALID_MULTIPART', 'Dữ liệu tải lên không hợp lệ.');
    const headers = buffer.subarray(contentStart, headerEnd).toString('utf8');
    const disposition = /content-disposition:\s*form-data;([^\r\n]+)/i.exec(headers)?.[1] || '';
    const fieldName = /name="([^"]+)"/i.exec(disposition)?.[1];
    const filename = /filename="([^"]*)"/i.exec(disposition)?.[1];
    contentStart = headerEnd + 4;
    const contentEnd = buffer.indexOf(Buffer.from('\r\n'), contentStart);
    const nextBoundary = buffer.indexOf(marker, contentStart);
    if (nextBoundary < 0) break;
    const end = nextBoundary - 2;
    if (!fieldName || end < contentStart) throw new HttpError(400, 'INVALID_MULTIPART', 'Dữ liệu tải lên không hợp lệ.');
    const data = buffer.subarray(contentStart, end);

    if (filename !== undefined) {
      if (fieldName !== 'file' || file) throw new HttpError(400, 'INVALID_FILE', 'Chỉ được tải lên một file CV.');
      file = { originalName: path.basename(filename).slice(0, 180), buffer: data };
    } else {
      fields[fieldName] = data.toString('utf8');
    }
    cursor = nextBoundary;
    if (contentEnd < 0) break;
  }
  return { fields, file };
}

function hasSupportedSignature(file) {
  const extension = path.extname(file.originalName).toLowerCase();
  const bytes = file.buffer;
  if (extension === '.pdf') return bytes.subarray(0, 5).toString() === '%PDF-';
  if (extension === '.doc') return bytes.subarray(0, 8).equals(Buffer.from('D0CF11E0A1B11AE1', 'hex'));
  if (extension === '.docx') return bytes.subarray(0, 4).equals(Buffer.from('504B0304', 'hex'));
  return false;
}

export async function receiveApplicationUpload(req, _res, next) {
  try {
    const contentType = req.get('content-type') || '';
    const boundary = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
    if (!contentType.toLowerCase().startsWith('multipart/form-data') || !boundary) {
      throw new HttpError(400, 'MULTIPART_REQUIRED', 'Vui lòng gửi hồ sơ dưới dạng FormData.');
    }

    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_FILE_SIZE + 128 * 1024) throw new HttpError(413, 'FILE_TOO_LARGE', 'CV không được vượt quá 5 MB.');
      chunks.push(chunk);
    }
    const { fields, file } = parseMultipart(Buffer.concat(chunks), boundary[1] || boundary[2].trim());
    if (!file || file.buffer.length === 0) throw new HttpError(400, 'CV_REQUIRED', 'Vui lòng chọn file CV.');
    if (file.buffer.length > MAX_FILE_SIZE) throw new HttpError(413, 'FILE_TOO_LARGE', 'CV không được vượt quá 5 MB.');
    if (!ALLOWED_EXTENSIONS.has(path.extname(file.originalName).toLowerCase()) || !hasSupportedSignature(file)) {
      throw new HttpError(400, 'INVALID_FILE_TYPE', 'CV phải là file PDF, DOC hoặc DOCX hợp lệ.');
    }
    const coverLetter = (fields.coverLetter || '').trim();
    if (coverLetter.length > 3000) throw new HttpError(400, 'COVER_LETTER_TOO_LONG', 'Thư giới thiệu không được vượt quá 3000 ký tự.');

    req.body = {
    jobId: fields.jobId,
     coverLetter,
    };

    await mkdir(uploadDirectory, { recursive: true });
    const storedName = `${randomUUID()}${path.extname(file.originalName).toLowerCase()}`;
    await writeFile(path.join(uploadDirectory, storedName), file.buffer, { flag: 'wx', mode: 0o640 });
    req.applicationUpload = { cvUrl: `/uploads/${storedName}`, cvOriginalName: file.originalName, coverLetter };
    next();
  } catch (error) {
    next(error);
  }
}

export async function removeApplicationUpload(cvUrl) {
  if (!cvUrl || !/^\/uploads\/[\da-f-]+\.(pdf|doc|docx)$/i.test(cvUrl)) return;
  try { await unlink(path.join(uploadDirectory, path.basename(cvUrl))); } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
