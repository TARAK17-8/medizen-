import assert from 'node:assert/strict';
import test from 'node:test';
import { validateImageInput } from '../src/services/imageInput.js';

const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]).toString('base64');

test('accepts a supported image and detects its MIME type', () => {
  assert.deepEqual(validateImageInput(png), {
    valid: true,
    imageData: png,
    mimeType: 'image/png',
  });
});

test('accepts a matching data URI and rejects a mismatched declared type', () => {
  assert.equal(validateImageInput(`data:image/png;base64,${png}`).valid, true);
  assert.equal(validateImageInput(png, 'image/jpeg').valid, false);
});

test('rejects invalid image data and payloads larger than 10MB', () => {
  assert.equal(validateImageInput('not-an-image').valid, false);

  const oversizedImage = Buffer.alloc(10 * 1024 * 1024 + 1);
  oversizedImage.set([0xff, 0xd8, 0xff]);
  const result = validateImageInput(oversizedImage.toString('base64'));

  assert.equal(result.valid, false);
  assert.equal(result.status, 413);
});
