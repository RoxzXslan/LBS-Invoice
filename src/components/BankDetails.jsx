import React, { useState } from "react";
import { Upload, X, Edit2, Save, XCircle } from "lucide-react";

const BankDetails = ({ bank, onUpdateBank }) => {
  const [bankDetails, setBankDetails] = useState(bank);
  const [isEditing, setIsEditing] = useState(false);
  const [editedDetails, setEditedDetails] = useState(bank);

  const handleEdit = () => {
    setEditedDetails(bankDetails);
    setIsEditing(true);
  };

  const handleSave = () => {
    setBankDetails(editedDetails);
    if (onUpdateBank) onUpdateBank(editedDetails);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedDetails(bankDetails);
    setIsEditing(false);
  };

  const updateEditedDetail = (key, value) => {
    setEditedDetails({
      ...editedDetails,
      [key]: value
    });
  };

  const handleQRUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateEditedDetail('qrCode', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeQRCode = () => {
    updateEditedDetail('qrCode', null);
  };

  const DisplayField = ({ label, value }) => (
    <div className="flex items-start space-x-2 py-1">
      <span className="font-semibold text-gray-700 w-32 text-sm">{label}</span>
      <span className="font-semibold text-gray-700 text-sm">:</span>
      <span className="flex-1 text-gray-600 text-sm">{value || "N/A"}</span>
    </div>
  );

  const InputField = ({ label, value, name }) => (
    <div className="flex items-center space-x-2 py-1">
      <span className="font-semibold text-gray-700 w-32 text-sm">{label}</span>
      <span className="font-semibold text-gray-700 text-sm">:</span>
      <input
        type="text"
        name={name}
        value={value}
        onChange={(e) => updateEditedDetail(name, e.target.value)}
        className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );

  const hasUPIorQR = bankDetails.upiNumber || bankDetails.qrCode;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between border-b pb-2 mb-3">
        <h3 className="font-bold text-lg text-gray-800">Payment Details</h3>
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded text-sm transition-colors"
          >
            <Edit2 size={14} />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1.5 rounded text-sm transition-colors"
            >
              <Save size={14} />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white px-3 py-1.5 rounded text-sm transition-colors"
            >
              <XCircle size={14} />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="space-y-1">
        {!isEditing ? (
          <>
            <DisplayField label="Bank Name" value={bankDetails.name} />
            <DisplayField label="Account Number" value={bankDetails.account} />
            <DisplayField label="IFSC Code" value={bankDetails.ifsc} />
            <DisplayField label="Branch" value={bankDetails.branch} />
            
            {hasUPIorQR && (
              <div className="flex items-start gap-2 pt-2 border-t border-gray-200">
                {bankDetails.qrCode && (
                  <div className="flex-shrink-0">
                    <img 
                      src={bankDetails.qrCode} 
                      alt="QR Code" 
                      className="h-16 w-16 object-contain rounded-lg" 
                    />
                  </div>
                )}
                
                {bankDetails.upiNumber && (
                  <div className="flex-1 flex items-center space-x-2 py-1 justify-between">
                    <span className={`font-semibold text-gray-700 text-sm ${bankDetails.qrCode ? 'w-auto' : 'w-32'}`}>UPI Number</span>
                    <span className="font-semibold text-gray-700 text-sm justify-between flex">:</span>
                    <span className="flex-1 text-gray-600 text-sm">{bankDetails.upiNumber}</span>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <InputField 
              label="Bank Name" 
              value={editedDetails.name} 
              name="name" 
            />
            <InputField 
              label="Account Number" 
              value={editedDetails.account} 
              name="account" 
            />
            <InputField 
              label="IFSC Code" 
              value={editedDetails.ifsc} 
              name="ifsc" 
            />
            <InputField 
              label="Branch" 
              value={editedDetails.branch || ""} 
              name="branch" 
            />

            <div className="flex items-start gap-2 pt-2 border-t border-gray-200">
              <div className="flex-shrink-0">
                {editedDetails.qrCode ? (
                  <div className="relative inline-block">
                    <img 
                      src={editedDetails.qrCode} 
                      alt="QR Code" 
                      className="h-16 w-16 object-contain rounded-lg" 
                    />
                    <button
                      onClick={removeQRCode}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                      title="Remove QR Code"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-2 rounded border border-blue-300 flex items-center gap-2 text-xs transition-colors h-24 w-24 justify-center flex-col">
                    <Upload size={16} />
                    <span className="text-center">Upload QR</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleQRUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              <div className="flex-1 flex items-center space-x-2">
                <span className="font-semibold text-gray-700 w-auto text-sm">UPI Number</span>
                <span className="font-semibold text-gray-700 text-sm flex justify-between">:</span>
                <input
                  type="text"
                  name="upiNumber"
                  value={editedDetails.upiNumber || ""}
                  onChange={(e) => updateEditedDetail('upiNumber', e.target.value)}
                  className="flex-1 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Enter UPI ID"
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BankDetails;