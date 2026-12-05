// ═══════════════════════════════════════════════════════════════
// Medizen AI — Symptom Routes (Groq AI Intelligence)
// NO rule engines. Every decision is Groq AI.
// ═══════════════════════════════════════════════════════════════

import { Router } from 'express';
import { askGroq, getGroqErrorMessage, PROMPTS } from '../services/groqService.js';

export const symptomRouter = Router();

// ────────────────────────────────────────────────────────────
// POST /api/symptom/question — Grok AI generates next question
// ────────────────────────────────────────────────────────────
symptomRouter.post('/question', async (req, res) => {
  try {
    const { selectedRegion, conversationHistory, userProfile } = req.body;

    if (!selectedRegion) {
      return res.status(400).json({ success: false, error: 'selectedRegion is required' });
    }

    const userMessage = `Body region: ${selectedRegion}
Patient: ${userProfile?.age || 'Unknown'} year old ${userProfile?.gender || 'unknown gender'}, conditions: ${userProfile?.chronicConditions?.join(', ') || 'None reported'}
Conversation so far:
${(conversationHistory || []).map((qa) => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n\n') || '(No questions asked yet — this is the first question)'}

Generate the next follow-up question.`;

    const result = await askGroq(PROMPTS.ADAPTIVE_QUESTION, userMessage, 0.3);

    // If Grok detected an emergency during questioning
    if (result.isEmergency) {
      return res.json({
        success: true,
        data: {
          isEmergency: true,
          pattern: 'Grok AI detected emergency pattern during symptom interview',
        },
      });
    }

    // If Grok says enough questions have been asked
    if (result.isComplete) {
      return res.json({
        success: true,
        data: {
          isComplete: true,
          question: result.question,
          options: result.options,
        },
      });
    }

    res.json({
      success: true,
      data: {
        question: result.question,
        options: result.options,
        questionType: result.questionContext || 'adaptive',
      },
    });
  } catch (error) {
    console.error('[Symptom/Question]', error.status || error.code || error.message);
    res.status(500).json({
      success: false,
      error: getGroqErrorMessage(error),
    });
  }
});

// ────────────────────────────────────────────────────────────
// POST /api/symptom/analyze — Grok AI does EVERYTHING:
// emergency detection + condition analysis + urgency + next steps
// ────────────────────────────────────────────────────────────
symptomRouter.post('/analyze', async (req, res) => {
  try {
    const { selectedRegion, conversationHistory, severity, userProfile } = req.body;

    if (
      typeof selectedRegion !== 'string' ||
      !selectedRegion.trim() ||
      !Array.isArray(conversationHistory) ||
      conversationHistory.length === 0 ||
      !severity
    ) {
      return res.status(400).json({
        success: false,
        error: 'selectedRegion, symptom answers, and severity are required',
      });
    }

    const userMessage = `Patient profile:
- Age: ${userProfile?.age || 'Unknown'}
- Gender: ${userProfile?.gender || 'Unknown'}
- Chronic Conditions: ${userProfile?.chronicConditions?.join(', ') || 'None'}
- Current Medications: ${userProfile?.medications?.join(', ') || 'None'}
- Allergies: ${userProfile?.allergies?.join(', ') || 'None'}

Body Region: ${selectedRegion}
Self-reported Severity: ${severity}

Full Symptom Conversation:
${conversationHistory.map((qa) => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n\n')}

Analyze these symptoms. Identify possible causes without diagnosing or claiming certainty. Assess emergency risk, urgency, practical recommendations, precautions, and when to seek medical care.`;

    const analysis = await askGroq(PROMPTS.EMERGENCY_AND_ANALYSIS, userMessage, 0.2);

    // Normalize the response to match what the frontend expects
    if (
      typeof analysis.isEmergency !== 'boolean' ||
      !Array.isArray(analysis.conditions) ||
      !Array.isArray(analysis.nextSteps) ||
      !['low', 'medium', 'high', 'emergency'].includes(analysis.urgencyLevel)
    ) {
      throw new Error('Groq returned an incomplete symptom analysis.');
    }

    const normalizedAnalysis = {
      isEmergency: analysis.isEmergency,
      lowConfidence: analysis.lowConfidence === true,
      conditions: analysis.conditions.map((c) => ({
        name: c.name,
        plainName: c.plainName,
        confidence: c.confidence,
        description: c.description,
      })),
      urgencyLevel: analysis.urgencyLevel === 'emergency' ? 'high' : analysis.urgencyLevel,
      nextSteps: analysis.nextSteps,
      disclaimer: analysis.disclaimer || 'This is AI-generated information, not a medical diagnosis. Consult a qualified healthcare professional.',
    };

    // If emergency, add emergency-specific fields
    if (analysis.isEmergency) {
      normalizedAnalysis.emergencyType = analysis.emergencyType;
      normalizedAnalysis.emergencyInstructions = analysis.emergencyInstructions;
    }

    res.json({ success: true, data: normalizedAnalysis });
  } catch (error) {
    console.error('[Symptom/Analyze]', error.status || error.code || error.message);
    res.status(500).json({
      success: false,
      error: getGroqErrorMessage(error),
    });
  }
});

// ────────────────────────────────────────────────────────────
// POST /api/symptom/validate — Grok AI contradiction detection
// ────────────────────────────────────────────────────────────
symptomRouter.post('/validate', async (req, res) => {
  try {
    const { conversationHistory } = req.body;

    if (!conversationHistory || conversationHistory.length < 2) {
      return res.json({
        success: true,
        data: { hasContradiction: false },
      });
    }

    const userMessage = `Review this medical symptom conversation for contradictions:

${conversationHistory.map((qa) => `Q: ${qa.question}\nA: ${qa.answer}`).join('\n\n')}

Check for logical inconsistencies in the patient's answers.`;

    const result = await askGroq(PROMPTS.CONTRADICTION_DETECTION, userMessage, 0.2);

    res.json({ success: true, data: result });
  } catch (error) {
    console.error('[Symptom/Validate]', error.message);
    res.status(500).json({
      success: false,
      error: 'Validation failed.',
    });
  }
});
