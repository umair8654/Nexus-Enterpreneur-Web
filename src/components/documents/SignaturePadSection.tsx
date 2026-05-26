import React, { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { Button } from '../ui/Button';
import { Eraser, Check } from 'lucide-react';

interface SignaturePadSectionProps {
  onSave: (dataUrl: string) => void;
  onCancel: () => void;
}

export const SignaturePadSection: React.FC<SignaturePadSectionProps> = ({
  onSave,
  onCancel,
}) => {
  const sigRef = useRef<SignatureCanvas>(null);

  const handleClear = () => sigRef.current?.clear();

  const handleSave = () => {
    if (sigRef.current?.isEmpty()) return;
    const dataUrl = sigRef.current?.toDataURL('image/png');
    if (dataUrl) onSave(dataUrl);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Sign below to confirm the document</p>
      <div className="border-2 border-dashed border-gray-300 rounded-lg bg-white">
        <SignatureCanvas
          ref={sigRef}
          canvasProps={{
            className: 'w-full h-40 rounded-lg',
            'aria-label': 'Signature pad',
          }}
          penColor="#1e40af"
        />
      </div>
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" leftIcon={<Eraser size={16} />} onClick={handleClear}>
          Clear
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="button" leftIcon={<Check size={16} />} onClick={handleSave}>
          Apply Signature
        </Button>
      </div>
    </div>
  );
};
