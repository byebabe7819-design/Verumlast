/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EvidenceFile } from '../types';

export async function calculateSHA512(data: ArrayBuffer): Promise<string> {
  const hashBuffer = await crypto.subtle.digest('SHA-512', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

export async function processFile(file: File): Promise<EvidenceFile> {
  const buffer = await file.arrayBuffer();
  const hash = await calculateSHA512(buffer);
  
  let gps: { latitude: number; longitude: number } | undefined;
  
  try {
    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
    });
    gps = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
    };
  } catch (e) {
    console.warn('Geolocation failed', e);
  }

  return {
    id: crypto.randomUUID(),
    name: file.name,
    type: file.type,
    size: file.size,
    hash,
    timestamp: Date.now(),
    gps,
    content: buffer,
  };
}

export function formatTimestamp(ts: number): string {
  return new Date(ts).toISOString();
}
