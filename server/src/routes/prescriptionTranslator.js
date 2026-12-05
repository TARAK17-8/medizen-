// ═══════════════════════════════════════════════════════════════
// Medizen AI — Prescription Translator Routes (Groq AI)
// Prescription images are analyzed directly by Groq's vision model.
// ═══════════════════════════════════════════════════════════════

import { Router } from 'express';
import { validateImageInput } from '../services/imageInput.js';
import { askGroqWithVision, getGroqErrorMessage, PROMPTS } from '../services/groqService.js';

export const prescriptionTranslatorRouter = Router();

function sanitizeInput(text) {
  return typeof text === 'string' ? text.trim().slice(0, 100) : '';
}

// ────────────────────────────────────────────────────────────
// POST /api/prescription-translator/translate
// Full prescription translation pipeline
// ────────────────────────────────────────────────────────────
prescriptionTranslatorRouter.post('/translate', async (req, res) => {
  try {
    const { image, imageMimeType, language, userProfile } = req.body;
    const imageInput = validateImageInput(image, imageMimeType);
    if (!imageInput.valid) {
      return res.status(imageInput.status).json({ success: false, error: imageInput.error });
    }

    const targetLanguage = sanitizeInput(language) || 'English';
    const chronicConditions = Array.isArray(userProfile?.chronicConditions)
      ? userProfile.chronicConditions.filter((condition) => typeof condition === 'string').join(', ')
      : '';
    const patientAge = typeof userProfile?.age === 'number' ? userProfile.age : 'Unknown';
    const visionResult = await askGroqWithVision(
      PROMPTS.PRESCRIPTION_IMAGE_ANALYSIS,
      `Read and analyze the attached prescription image directly.

Requested language for translated text and explanation: ${targetLanguage}
Patient age, if provided: ${patientAge}
Patient conditions, if provided: ${chronicConditions || 'None specified'}

Do not fill gaps using patient context. Only extract information clearly supported by the image.`,
      imageInput.imageData,
      imageInput.mimeType,
      0.1,
    );

    if (
      visionResult.isReadable !== true ||
      visionResult.isPrescription !== true ||
      typeof visionResult.ocrText !== 'string' ||
      !visionResult.ocrText.trim()
    ) {
      return res.status(422).json({
        success: false,
        error: 'Could not clearly read this prescription. Please try a sharper, well-lit image with the full prescription in frame.',
      });
    }

    const medicineTable = (Array.isArray(visionResult.medicineTable) ? visionResult.medicineTable : [])
      .filter((medicine) => medicine && typeof medicine === 'object')
      .map((medicine) => ({
        medicineName: typeof medicine.medicineName === 'string' ? medicine.medicineName : '',
        dosage: medicine.dosage || 'Not specified in prescription',
        frequency: medicine.frequency || 'Not specified in prescription',
        duration: medicine.duration || 'Not specified in prescription',
        specialInstructions: medicine.specialInstructions || 'Not specified in prescription',
      }))
      .filter((medicine) => medicine.medicineName);
    const patientName = typeof visionResult.patientName === 'string' ? visionResult.patientName : '';
    const doctorName = typeof visionResult.doctorName === 'string' ? visionResult.doctorName : '';
    const prescriptionDate = typeof visionResult.prescriptionDate === 'string' ? visionResult.prescriptionDate : '';
    const details = [
      patientName && `Patient name: ${patientName}`,
      doctorName && `Doctor name: ${doctorName}`,
      prescriptionDate && `Prescription date: ${prescriptionDate}`,
    ].filter(Boolean);
    const confidence = ['high', 'medium', 'low'].includes((visionResult.confidence || '').toLowerCase())
      ? visionResult.confidence.toLowerCase()
      : 'low';
    const confidenceScore = Number.isFinite(visionResult.confidenceScore)
      ? Math.max(0, Math.min(100, visionResult.confidenceScore))
      : 0;

    const response = {
      ocrText: visionResult.ocrText,
      cleanedText: typeof visionResult.cleanedText === 'string' ? visionResult.cleanedText : visionResult.ocrText,
      translatedText: typeof visionResult.translatedText === 'string' ? visionResult.translatedText : '',
      explanation: [...details, visionResult.explanation].filter((value) => typeof value === 'string' && value).join('\n\n'),
      patientName,
      doctorName,
      prescriptionDate,
      medicineTable,
      generalInstructions: typeof visionResult.generalInstructions === 'string' && visionResult.generalInstructions
        ? visionResult.generalInstructions
        : null,
      followUpNote: typeof visionResult.followUpNote === 'string' && visionResult.followUpNote
        ? visionResult.followUpNote
        : null,
      confidence,
      confidenceScore,
      unclearSections: Array.isArray(visionResult.unclearSections) ? visionResult.unclearSections : [],
      detectedLanguage: typeof visionResult.detectedLanguage === 'string' ? visionResult.detectedLanguage : '',
      preservedElements: {
        patientName: patientName || null,
        medicineNames: medicineTable.map((medicine) => medicine.medicineName),
        dosages: medicineTable.map((medicine) => medicine.dosage).filter((dosage) => dosage !== 'Not specified in prescription'),
        doctorName: doctorName || null,
        hospitalName: null,
        dates: prescriptionDate ? [prescriptionDate] : [],
      },
      targetLanguage,
      safetyNotice: 'AI-generated translation. Please verify all prescription details with a qualified healthcare professional before taking any medication.',
    };

    res.json({ success: true, data: response });
  } catch (error) {
    console.error('[PrescriptionTranslator] Unexpected Error:', error.message);
    res.status(error?.status === 429 ? 503 : 502).json({
      success: false,
      error: getGroqErrorMessage(error),
    });
  }
});
