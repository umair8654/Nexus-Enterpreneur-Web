export type DocumentChamberStatus = 'draft' | 'in_review' | 'signed';

export interface ChamberDocument {
  id: string;
  name: string;
  type: string;
  size: string;
  status: DocumentChamberStatus;
  uploadedAt: string;
  ownerId: string;
  fileUrl?: string;
  signatureDataUrl?: string;
}
