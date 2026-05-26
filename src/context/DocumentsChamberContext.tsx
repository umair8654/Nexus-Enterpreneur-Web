import React, { createContext, useContext, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ChamberDocument, DocumentChamberStatus } from '../types/documentsChamber';

interface DocumentsChamberContextType {
  documents: ChamberDocument[];
  addDocument: (doc: Omit<ChamberDocument, 'id' | 'uploadedAt' | 'ownerId' | 'status'>) => void;
  updateDocumentStatus: (id: string, status: DocumentChamberStatus) => void;
  saveSignature: (id: string, signatureDataUrl: string) => void;
  removeDocument: (id: string) => void;
}

const DocumentsChamberContext = createContext<DocumentsChamberContextType | undefined>(
  undefined
);

const STORAGE_KEY = 'nexus_chamber_documents';

const seedDocuments: ChamberDocument[] = [
  {
    id: 'd1',
    name: 'Investment Agreement.pdf',
    type: 'application/pdf',
    size: '1.2 MB',
    status: 'in_review',
    uploadedAt: new Date().toISOString(),
    ownerId: 'e1',
  },
  {
    id: 'd2',
    name: 'NDA Template.docx',
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    size: '856 KB',
    status: 'draft',
    uploadedAt: new Date().toISOString(),
    ownerId: 'e1',
  },
];

export const DocumentsChamberProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAuth();
  const [documents, setDocuments] = useLocalStorage<ChamberDocument[]>(
    STORAGE_KEY,
    seedDocuments
  );

  const addDocument = useCallback(
    (doc: Omit<ChamberDocument, 'id' | 'uploadedAt' | 'ownerId' | 'status'>) => {
      if (!user) return;
      const newDoc: ChamberDocument = {
        ...doc,
        id: `doc-${Date.now()}`,
        uploadedAt: new Date().toISOString(),
        ownerId: user.id,
        status: 'draft',
      };
      setDocuments((prev) => [...prev, newDoc]);
    },
    [user, setDocuments]
  );

  const updateDocumentStatus = useCallback(
    (id: string, status: DocumentChamberStatus) => {
      setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)));
    },
    [setDocuments]
  );

  const saveSignature = useCallback(
    (id: string, signatureDataUrl: string) => {
      setDocuments((prev) =>
        prev.map((d) =>
          d.id === id ? { ...d, signatureDataUrl, status: 'signed' as const } : d
        )
      );
    },
    [setDocuments]
  );

  const removeDocument = useCallback(
    (id: string) => {
      setDocuments((prev) => prev.filter((d) => d.id !== id));
    },
    [setDocuments]
  );

  return (
    <DocumentsChamberContext.Provider
      value={{
        documents: user ? documents.filter((d) => d.ownerId === user.id) : documents,
        addDocument,
        updateDocumentStatus,
        saveSignature,
        removeDocument,
      }}
    >
      {children}
    </DocumentsChamberContext.Provider>
  );
};

export const useDocumentsChamber = (): DocumentsChamberContextType => {
  const ctx = useContext(DocumentsChamberContext);
  if (!ctx) throw new Error('useDocumentsChamber must be used within DocumentsChamberProvider');
  return ctx;
};
