/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { ForensicFindings, SYSTEM_PROMPT } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function runForensicAnalysis(evidenceText: string, evidenceHashes: string[]): Promise<ForensicFindings> {
  const model = "gemini-3.1-pro-preview";
  
  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { text: SYSTEM_PROMPT },
          { text: `Analyze the following evidence and return a structured forensic report in JSON format.
          
          Evidence Content:
          ${evidenceText}
          
          Evidence Hashes:
          ${evidenceHashes.join(', ')}
          ` }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          case_id: { type: Type.STRING },
          evidence_hashes: { type: Type.ARRAY, items: { type: Type.STRING } },
          forensic_findings: {
            type: Type.OBJECT,
            properties: {
              contradictions: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              document_anomalies: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              communications_gaps: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              linguistic_patterns: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              timeline_gaps: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              financial_flags: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              legal_violations: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              audio_verification: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
              advisory_notes: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { type: { type: Type.STRING }, severity: { type: Type.STRING }, description: { type: Type.STRING } } } },
            }
          },
          integrity_score: { type: Type.NUMBER },
          confidence_interval: { type: Type.STRING },
          constitutional_hash: { type: Type.STRING },
          verdict_classification: { type: Type.STRING, enum: ["FRAUD_DETECTED", "NO_FRAUD", "INSUFFICIENT_EVIDENCE"] }
        },
        required: ["case_id", "evidence_hashes", "forensic_findings", "integrity_score", "confidence_interval", "constitutional_hash", "verdict_classification"]
      }
    }
  });

  return JSON.parse(response.text);
}
