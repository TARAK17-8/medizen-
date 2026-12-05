// ═══════════════════════════════════════════════════════════════
// Medizen AI — Prescription Translation Routes (Groq AI)
// Image uploads are analyzed directly by Groq's vision model.
// ═══════════════════════════════════════════════════════════════

import { Router } from 'express';
import { validateImageInput } from '../services/imageInput.js';
import { askGroq, askGroqWithVision, getGroqErrorMessage, PROMPTS } from '../services/groqService.js';

export const prescriptionRouter = Router();

// POST /api/prescription/translate — Full prescription translation pipeline
prescriptionRouter.post('/translate', async (req, res) => {
  try {
    const { image, prescriptionText, language, userProfile } = req.body;

    let rawText = prescriptionText || '';

    // Analyze image input directly; retain support for callers that send text.
    if (image && !rawText) {
      const imageInput = validateImageInput(image, req.body.imageMimeType);
      if (!imageInput.valid) {
        return res.status(imageInput.status).json({ success: false, error: imageInput.error });
      }

      const visionResult = await askGroqWithVision(
        PROMPTS.PRESCRIPTION_IMAGE_ANALYSIS,
        `Read and translate the attached prescription image directly into ${language || 'English'}.
Patient age: ${userProfile?.age || 'Unknown'}
Patient conditions: ${(Array.isArray(userProfile?.chronicConditions) ? userProfile.chronicConditions : []).join(', ') || 'None specified'}
Do not guess any unclear or missing prescription details.`,
        imageInput.imageData,
        imageInput.mimeType,
        0.1,
      );

      if (visionResult.isReadable !== true || visionResult.isPrescription !== true) {
        return res.status(422).json({
          success: false,
          error: 'Could not clearly read this prescription. Please try a sharper, well-lit image.',
        });
      }

      return res.json({
        success: true,
        data: {
          ...visionResult,
          safetyNotice: 'AI-generated interpretation. Verify all prescription details with a qualified healthcare professional.',
        },
      });
    }

    if (!rawText) {
      return res.status(400).json({
        success: false,
        error: 'Either image or prescriptionText is required',
      });
    }

    const userMessage = `Raw prescription text: "${rawText}"

Patient language preference: ${language || 'English'}
Patient age: ${userProfile?.age || 'Unknown'}, conditions: ${userProfile?.chronicConditions?.join(', ') || 'None'}

Translate this prescription into simple, patient-friendly language.`;

    const result = await askGroq(PROMPTS.PRESCRIPTION_TRANSLATION, userMessage, 0.2);

    res.json({ success: true, data: result });
  } catch (error) {
    console.error('[Prescription/Translate]', error.message);
    res.status(error?.status === 429 ? 503 : 502).json({
      success: false,
      error: getGroqErrorMessage(error),
    });
  }
});
