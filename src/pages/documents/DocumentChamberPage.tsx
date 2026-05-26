import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Eye, PenLine, Trash2, FileText } from 'lucide-react';
import toast from 'react-hot-toast';
import { PageHeader } from '../../components/ui/PageHeader';
import { Button } from '../../components/ui/Button';
import { Card, CardHeader, CardBody } from '../../components/ui/Card';
import { Modal } from '../../components/ui/Modal';
import { EmptyState } from '../../components/ui/EmptyState';
import { DocumentStatusBadge } from '../../components/documents/DocumentStatusBadge';
import { DocumentPreviewModal } from '../../components/documents/DocumentPreviewModal';
import { SignaturePadSection } from '../../components/documents/SignaturePadSection';
import { useDocumentsChamber } from '../../context/DocumentsChamberContext';
import { ChamberDocument } from '../../types/documentsChamber';

export const DocumentChamberPage: React.FC = () => {
  const { documents, addDocument, updateDocumentStatus, saveSignature, removeDocument } =
    useDocumentsChamber();
  const [previewDoc, setPreviewDoc] = useState<ChamberDocument | null>(null);
  const [signingDoc, setSigningDoc] = useState<ChamberDocument | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      acceptedFiles.forEach((file) => {
        const fileUrl = file.type.includes('pdf') ? URL.createObjectURL(file) : undefined;
        addDocument({
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
          fileUrl,
        });
      });
      toast.success(`${acceptedFiles.length} file(s) uploaded`);
    },
    [addDocument]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
  });

  return (
    <div className="space-y-6 animate-fade-in" data-tour="document-chamber">
      <PageHeader
        title="Document Chamber"
        description="Contracts, deals, and e-signatures in one secure place"
      />

      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-primary-500 bg-primary-50'
            : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        <Upload size={40} className="mx-auto text-primary-500 mb-3" />
        <p className="text-gray-900 font-medium">
          {isDragActive ? 'Drop files here...' : 'Drag & drop PDF or DOC files'}
        </p>
        <p className="text-sm text-gray-500 mt-1">or click to browse</p>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-lg font-medium text-gray-900">Your Documents</h2>
        </CardHeader>
        <CardBody>
          {documents.length > 0 ? (
            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="p-2 bg-primary-50 rounded-lg shrink-0">
                    <FileText size={28} className="text-primary-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-medium text-gray-900 truncate">{doc.name}</h3>
                      <DocumentStatusBadge status={doc.status} />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      {doc.size} · {new Date(doc.uploadedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Eye size={16} />}
                      onClick={() => setPreviewDoc(doc)}
                    >
                      Preview
                    </Button>
                    {doc.status !== 'signed' && (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            updateDocumentStatus(
                              doc.id,
                              doc.status === 'draft' ? 'in_review' : 'in_review'
                            )
                          }
                        >
                          Submit for Review
                        </Button>
                        <Button
                          size="sm"
                          leftIcon={<PenLine size={16} />}
                          onClick={() => setSigningDoc(doc)}
                        >
                          Sign
                        </Button>
                      </>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-error-600"
                      onClick={() => {
                        removeDocument(doc.id);
                        toast.success('Document removed');
                      }}
                      aria-label="Delete"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<FileText size={24} />}
              title="No documents yet"
              description="Upload contracts and deal documents to get started"
            />
          )}
        </CardBody>
      </Card>

      <DocumentPreviewModal
        document={previewDoc}
        isOpen={!!previewDoc}
        onClose={() => setPreviewDoc(null)}
      />

      <Modal
        isOpen={!!signingDoc}
        onClose={() => setSigningDoc(null)}
        title={`Sign: ${signingDoc?.name ?? ''}`}
        size="lg"
      >
        {signingDoc && (
          <SignaturePadSection
            onCancel={() => setSigningDoc(null)}
            onSave={(dataUrl) => {
              saveSignature(signingDoc.id, dataUrl);
              toast.success('Document signed');
              setSigningDoc(null);
            }}
          />
        )}
      </Modal>
    </div>
  );
};
