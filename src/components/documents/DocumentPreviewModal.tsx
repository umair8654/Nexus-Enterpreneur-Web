import React, { useState } from 'react';
import { Document, Page } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import '../../lib/pdfWorker';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { ChamberDocument } from '../../types/documentsChamber';
import { FileText } from 'lucide-react';

interface DocumentPreviewModalProps {
  document: ChamberDocument | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DocumentPreviewModal: React.FC<DocumentPreviewModalProps> = ({
  document: doc,
  isOpen,
  onClose,
}) => {
  const [numPages, setNumPages] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);

  if (!doc) return null;

  const isPdf = doc.type.includes('pdf') || doc.name.toLowerCase().endsWith('.pdf');

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={doc.name} size="xl">
      <div className="min-h-[300px] flex flex-col items-center">
        {isPdf && doc.fileUrl ? (
          <>
            <Document
              file={doc.fileUrl}
              onLoadSuccess={({ numPages: n }) => setNumPages(n)}
              loading={
                <div className="py-12 text-gray-500">Loading document...</div>
              }
              error={
                <div className="py-12 text-center text-gray-500">
                  Unable to preview this PDF.
                </div>
              }
            >
              <Page pageNumber={pageNumber} width={Math.min(600, window.innerWidth - 80)} />
            </Document>
            {numPages && numPages > 1 && (
              <div className="flex items-center gap-4 mt-4">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pageNumber <= 1}
                  onClick={() => setPageNumber((p) => p - 1)}
                >
                  Previous
                </Button>
                <span className="text-sm text-gray-600">
                  Page {pageNumber} of {numPages}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={pageNumber >= numPages}
                  onClick={() => setPageNumber((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="py-16 text-center">
            <FileText size={64} className="mx-auto text-primary-400 mb-4" />
            <p className="text-gray-700 font-medium">{doc.name}</p>
            <p className="text-sm text-gray-500 mt-2">
              {doc.type.includes('word') || doc.name.endsWith('.docx')
                ? 'Word document preview is simulated. Download to view locally.'
                : 'Upload a PDF to enable full preview.'}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};
