// ═══════════════════════════════════════════════════════════════
// Medizen AI — Medicine Routes (Groq AI Intelligence)
// Image scans use Groq's vision-capable model directly.
// ═══════════════════════════════════════════════════════════════

import { Router } from 'express';
import { validateImageInput } from '../services/imageInput.js';
import { askGroq, askGroqWithVision, getGroqErrorMessage, PROMPTS } from '../services/groqService.js';

export const medicineRouter = Router();

const ensureArray = (val) => {
  if (Array.isArray(val)) return val.filter((item) => typeof item === 'string');
  if (typeof val === 'string') return val.split(',').map(s => s.trim()).filter(Boolean);
  return [];
};

const LANGUAGE_NAMES = {
  en: 'English',
  hi: 'Hindi',
  te: 'Telugu',
  ta: 'Tamil',
  kn: 'Kannada',
  ml: 'Malayalam',
  mr: 'Marathi',
  bn: 'Bengali',
  gu: 'Gujarati',
  pa: 'Punjabi',
  ur: 'Urdu',
};

// ────────────────────────────────────────────────────────────
// POST /api/medicine/scan — Direct AI image analysis
// ────────────────────────────────────────────────────────────
medicineRouter.post('/scan', async (req, res) => {
  try {
    const { image, imageMimeType, userMedications, userProfile, language } = req.body;
    const imageInput = validateImageInput(image, imageMimeType);
    if (!imageInput.valid) {
      return res.status(imageInput.status).json({ success: false, error: imageInput.error });
    }
    const targetLanguage = LANGUAGE_NAMES[language] || 'English';

    const visionResult = await askGroqWithVision(
      PROMPTS.MEDICINE_IMAGE_ANALYSIS,
      `Analyze this medicine package. Respond in ${targetLanguage}.

Patient current medicines: ${(Array.isArray(userMedications) ? userMedications : []).join(', ') || 'None specified'}
Patient conditions: ${(Array.isArray(userProfile?.chronicConditions) ? userProfile.chronicConditions : []).join(', ') || 'None specified'}
Patient age: ${userProfile?.age || 'Unknown'}

Do not infer personal dosage instructions. Report only details visible in the image and reliable general medicine information for a confidently identified product.`,
      imageInput.imageData,
      imageInput.mimeType,
      0.1,
    );

    if (
      visionResult.isIdentified !== true ||
      (visionResult.confidence || '').toLowerCase() !== 'high' ||
      typeof visionResult.brandName !== 'string' ||
      !visionResult.brandName.trim()
    ) {
      return res.status(422).json({
        success: false,
        error: 'Could not confidently identify this medicine. Please try a clearer image showing the medicine name and label.',
      });
    }

    const expiryDate = typeof visionResult.expiryDate === 'string' ? visionResult.expiryDate : '';
    const expiryStatus = expiryDate && ['safe', 'expiring_soon', 'expired'].includes(visionResult.expiryStatus)
      ? visionResult.expiryStatus
      : 'unknown';
    const normalizedResult = {
      identity: {
        brandName: visionResult.brandName.trim(),
        genericName: typeof visionResult.genericName === 'string' ? visionResult.genericName : '',
        composition: typeof visionResult.composition === 'string' ? visionResult.composition : '',
        strength: typeof visionResult.strength === 'string' ? visionResult.strength : '',
        form: typeof visionResult.form === 'string' ? visionResult.form : '',
        manufacturer: typeof visionResult.manufacturer === 'string' ? visionResult.manufacturer : '',
        expiryDate,
        batchNumber: '',
        storageInstructions: typeof visionResult.storageInstructions === 'string' ? visionResult.storageInstructions : '',
      },
      purpose: typeof visionResult.purpose === 'string' ? visionResult.purpose : '',
      howToTake: [
        visionResult.howToTake,
        visionResult.labelInstructions,
      ].filter((instruction) => typeof instruction === 'string' && instruction.trim()).join(' · '),
      sideEffects: {
        common: ensureArray(visionResult.commonSideEffects),
        serious: ensureArray(visionResult.seriousSideEffects),
      },
      contraindications: ensureArray(visionResult.doNotTakeWith),
      interactions: (Array.isArray(visionResult.interactions) ? visionResult.interactions : [])
        .filter((i) => i && typeof i === 'object')
        .map((i) => ({
        medicationName: i.medicine,
        severity: { minor: 1, moderate: 2, major: 4, contraindicated: 5 }[i.severity] || 2,
        description: i.description,
        recommendation: i.action,
        })),
      expiryStatus,
      warningLevel: ['safe', 'caution', 'warning', 'danger'].includes(visionResult.warningLevel)
        ? visionResult.warningLevel
        : 'unknown',
      patientSpecificWarnings: ensureArray(visionResult.patientSpecificWarnings),
    };

    res.json({ success: true, data: normalizedResult });
  } catch (error) {
    console.error('[Medicine/Scan]', error.message);
    res.status(error?.status === 429 ? 503 : 502).json({
      success: false,
      error: getGroqErrorMessage(error),
    });
  }
});

// ────────────────────────────────────────────────────────────
// POST /api/medicine/lookup — Look up medicine by name
// Grok AI provides all information directly
// ────────────────────────────────────────────────────────────
medicineRouter.post('/lookup', async (req, res) => {
  try {
    const { medicineName, userMedications, userProfile, language } = req.body;

    if (!medicineName) {
      return res.status(400).json({ success: false, error: 'medicineName is required' });
    }

    const userMessage = `OCR text from medicine image: "${medicineName}"

Patient current medicines: ${(userMedications || []).join(', ') || 'None specified'}
Patient conditions: ${userProfile?.chronicConditions?.join(', ') || 'None specified'}
Patient age: ${userProfile?.age || 'Unknown'}

Identify this medicine and provide complete information.
IMPORTANT: The patient's language is "${language || 'en'}". You MUST translate the following fields into this language (return the JSON values in this language):
- whatItTreats
- howToTake
- commonSideEffects
- seriousSideEffects
- storageInstructions
- doNotTakeWith
- interactions.description
- interactions.action
- patientSpecificWarnings
DO NOT translate the brandName or genericName. They should remain in English.`;

    const grokResult = await askGroq(PROMPTS.MEDICINE_IDENTIFICATION, userMessage, 0.1);

    const normalizedResult = {
      identity: {
        brandName: grokResult.brandName || medicineName,
        genericName: grokResult.genericName || '',
        strength: grokResult.strength || '',
        form: grokResult.form || 'tablet',
        manufacturer: grokResult.manufacturer || '',
        expiryDate: '',
        batchNumber: '',
        storageInstructions: grokResult.storageInstructions || '',
      },
      purpose: grokResult.whatItTreats || '',
      howToTake: grokResult.howToTake || '',
      sideEffects: {
        common: ensureArray(grokResult.commonSideEffects),
        serious: ensureArray(grokResult.seriousSideEffects),
      },
      contraindications: ensureArray(grokResult.doNotTakeWith),
      interactions: (grokResult.interactions || []).map((i) => ({
        medicationName: i.medicine,
        severity: { minor: 1, moderate: 2, major: 4, contraindicated: 5 }[i.severity] || 2,
        description: i.description,
        recommendation: i.action,
      })),
      expiryStatus: 'safe',
      warningLevel: grokResult.warningLevel || 'safe',
      patientSpecificWarnings: ensureArray(grokResult.patientSpecificWarnings),
    };

    res.json({ success: true, data: normalizedResult });
  } catch (error) {
    console.error('[Medicine/Lookup]', error.message);
    res.status(500).json({ success: false, error: 'Lookup failed.' });
  }
});

// ────────────────────────────────────────────────────────────
// POST /api/medicine/interactions — Standalone interaction check
// ────────────────────────────────────────────────────────────
medicineRouter.post('/interactions', async (req, res) => {
  try {
    const { newMedicine, currentMedicines, userProfile } = req.body;

    if (!newMedicine) {
      return res.status(400).json({ success: false, error: 'newMedicine is required' });
    }

    const userMessage = `New medicine: ${newMedicine}
Current medicines: ${(currentMedicines || []).join(', ') || 'None'}
Patient age: ${userProfile?.age || 'Unknown'}, conditions: ${userProfile?.chronicConditions?.join(', ') || 'None'}

Check for drug interactions and contraindications.`;

    const result = await askGroq(PROMPTS.DRUG_INTERACTION, userMessage, 0.1);

    res.json({ success: true, data: result });
  } catch (error) {
    console.error('[Medicine/Interactions]', error.message);
    res.status(500).json({ success: false, error: 'Interaction check failed.' });
  }
});
