const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const DATA_URI_PATTERN = /^data:(image\/(?:jpeg|png|webp));base64,/i;
const BASE64_PATTERN = /^[A-Za-z0-9+/]*={0,2}$/;

function detectImageMimeType(buffer) {
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  ) {
    return 'image/jpeg';
  }

  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return 'image/png';
  }

  if (
    buffer.length >= 12 &&
    buffer.toString('ascii', 0, 4) === 'RIFF' &&
    buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    return 'image/webp';
  }

  return null;
}

export function validateImageInput(image, declaredMimeType) {
  if (typeof image !== 'string' || image.length === 0) {
    return { valid: false, status: 400, error: 'Image data is required.' };
  }

  const dataUriMatch = image.match(DATA_URI_PATTERN);
  const imageData = dataUriMatch ? image.slice(dataUriMatch[0].length) : image;
  const dataUriMimeType = dataUriMatch?.[1]?.toLowerCase();

  const padding = imageData.endsWith('==') ? 2 : imageData.endsWith('=') ? 1 : 0;
  const estimatedSize = Math.floor((imageData.length * 3) / 4) - padding;
  if (estimatedSize > MAX_IMAGE_SIZE_BYTES) {
    return { valid: false, status: 413, error: 'Image file is too large. Maximum size is 10MB.' };
  }

  if (
    imageData.length % 4 !== 0 ||
    imageData.length !== imageData.trim().length ||
    !BASE64_PATTERN.test(imageData)
  ) {
    return { valid: false, status: 400, error: 'Image data is invalid. Upload a JPEG, PNG, or WebP image.' };
  }

  const buffer = Buffer.from(imageData, 'base64');
  if (buffer.length > MAX_IMAGE_SIZE_BYTES) {
    return { valid: false, status: 413, error: 'Image file is too large. Maximum size is 10MB.' };
  }

  const mimeType = detectImageMimeType(buffer);
  if (!mimeType) {
    return { valid: false, status: 400, error: 'The uploaded file is not a valid JPEG, PNG, or WebP image.' };
  }

  if (declaredMimeType !== undefined && typeof declaredMimeType !== 'string') {
    return { valid: false, status: 400, error: 'The image type is invalid.' };
  }

  const suppliedMimeType = declaredMimeType?.toLowerCase() || dataUriMimeType;
  if (suppliedMimeType && suppliedMimeType !== mimeType) {
    return { valid: false, status: 400, error: 'The image type does not match the uploaded file.' };
  }

  return { valid: true, imageData, mimeType };
}
