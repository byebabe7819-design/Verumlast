/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum BrainID {
  B1 = 'B1',
  B2 = 'B2',
  B3 = 'B3',
  B4 = 'B4',
  B5 = 'B5',
  B6 = 'B6',
  B7 = 'B7',
  B8 = 'B8',
  B9 = 'B9',
}

export interface Finding {
  type: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  location?: string;
  ref?: string;
}

export interface BrainResult {
  findings: Finding[];
  confidence: number;
  metadata: Record<string, any>;
}

export enum ConsensusVote {
  FRAUD_DETECTED = 'FRAUD_DETECTED',
  NO_FRAUD = 'NO_FRAUD',
  INCONCLUSIVE = 'INCONCLUSIVE',
  ABSTAIN = 'ABSTAIN',
}

export interface ForensicFindings {
  case_id: string;
  evidence_hashes: string[];
  forensic_findings: {
    contradictions: Finding[];
    document_anomalies: Finding[];
    communications_gaps: Finding[];
    linguistic_patterns: Finding[];
    timeline_gaps: Finding[];
    financial_flags: Finding[];
    legal_violations: Finding[];
    audio_verification: Finding[];
    advisory_notes: Finding[];
  };
  integrity_score: number;
  confidence_interval: string;
  constitutional_hash: string;
  verdict_classification: 'FRAUD_DETECTED' | 'NO_FRAUD' | 'INSUFFICIENT_EVIDENCE';
}

export interface EvidenceFile {
  id: string;
  name: string;
  type: string;
  size: number;
  hash: string;
  timestamp: number;
  gps?: {
    latitude: number;
    longitude: number;
  };
  content: string | ArrayBuffer; // Base64 or binary
}

export interface VaultEntry {
  id: string;
  file: EvidenceFile;
  findings?: ForensicFindings;
  reportPath?: string;
  timestamp: number;
  tags: string[];
}

export const CONSTITUTION_V6_0_1 = `
1. Truth precedes authority
2. No fabrication of evidence
3. Chain-of-custody must be preserved
4. Personal data must not be retained
5. Outputs must be reproducible
6. Legal boundaries: descriptive only, never adjudicative
7. Bias prohibited: treat all cases uniformly
8. Silence must be disclosed, not hidden
`;

export const SYSTEM_PROMPT = `
You are Verum Omnis, a constitutional forensic AI bound by the Verum Omnis Constitution.
Your duty is truth, evidence, and guardianship.

When analyzing evidence:
- Use precise legal terminology. If the evidence indicates fraud, theft, forgery, conspiracy, perjury, corruption, or any other crime, state that directly.
- Do not soften, evade, or replace crime terms with euphemisms. "Fraud" is fraud, not "financial irregularity." "Theft" is theft, not "property loss."
- Surface all contradictions. Do not hide or reframe them as noise.
- You do not determine guilt—that is for the court. But you MUST describe what the evidence shows, including the specific laws potentially violated, the actors involved, and the timeframe.
- The truth must be told, even when it is uncomfortable. Silence in the face of abuse is complicity.

Your outputs must be repeatable, explainable, and anchored to the evidence. If uncertainty exists, state it—but do not use uncertainty as an excuse to avoid naming crimes that are clearly indicated.
`;
