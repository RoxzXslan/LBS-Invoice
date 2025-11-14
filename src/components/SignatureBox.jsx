import React, { useState } from "react";
import { Upload, X } from "lucide-react";

const SignatureBox = ({ companySign, customerSign, onUpdateCompanySign, onUpdateCustomerSign }) => {
  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);

  const handleCompanySignUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateCompanySign(reader.result);
        setIsEditingCompany(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCustomerSignUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateCustomerSign(reader.result);
        setIsEditingCustomer(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeCompanySign = () => {
    onUpdateCompanySign(null);
    setIsEditingCompany(false);
  };

  const removeCustomerSign = () => {
    onUpdateCustomerSign(null);
    setIsEditingCustomer(false);
  };

  const container_style = {
    topLine : "mt-8 border-t pt-4",
    enclosure : "mt-8 border-2 border-gray-300 rounded-lg p-6"
  }

  return (
    <div className={container_style.topLine}>
      <div className="flex justify-between gap-8">
        {/* Customer Signature */}
        <div className="w-1/2 text-center">
          <p className="mb-4 font-semibold text-gray-700">Customer Signature</p>
          
          {customerSign ? (
            <div className="relative inline-block">
              <img 
                src={customerSign} 
                alt="Customer Signature" 
                className="mx-auto h-20 border-b-2 border-gray-400 px-4"
              />
              <button
                onClick={removeCustomerSign}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                title="Remove Signature"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="h-10 border-b-2 border-gray-400 flex items-center justify-center">
              <label className="cursor-pointer text-blue-600 hover:text-blue-800 flex items-center gap-2 text-sm">
                <Upload size={16} />
                Upload Signature
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomerSignUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
          
          <p className="mt-2 text-xs text-gray-500 italic">
            {customerSign ? "" : "(Leave blank for manual signature)"}
          </p>
        </div>

        {/* Vertical Divider */}
        <div className="border-l-2 border-gray-300"></div>

        {/* Company Signature */}
        <div className="w-1/2 text-center">
          <p className="mb-4 font-semibold text-gray-700">Company Signature</p>
          
          {companySign ? (
            <div className="relative inline-block">
              <img 
                src={companySign} 
                alt="Company Signature" 
                className="mx-auto h-20 border-b-2 border-gray-400 px-4" 
              />
              <button
                onClick={removeCompanySign}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                title="Remove Signature"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <div className="h-10 border-b-2 border-gray-400 flex items-center justify-center">
              <label className="cursor-pointer text-blue-600 hover:text-blue-800 flex items-center gap-2 text-sm">
                <Upload size={16} />
                Upload Signature
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCompanySignUpload}
                  className="hidden"
                />
              </label>
            </div>
          )}
          
          <p className="mt-2 text-sm text-gray-600">
            {companySign ? "Authorized Signatory" : ""}
          </p>
          <p className="text-xs text-gray-500 italic">
            {companySign ? "" : "(Leave blank for manual signature)"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignatureBox;