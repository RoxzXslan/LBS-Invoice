import React, { useState } from "react";
import { Edit2, Save, X, Upload } from "lucide-react";

const CompanyHeader = ({ company, onUpdateCompany }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(company);

  const handleEdit = () => {
    setFormData(company);
    setIsEditing(true);
  };

  const handleSave = () => {
    onUpdateCompany(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(company);
    setIsEditing(false);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      {/* Edit Button */}
      <div className="flex justify-start mb-2">
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-100 transition-colors flex items-center gap-1 text-sm"
            title="Edit Company Info"
          >
            <Edit2 size={16} />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="text-green-600 hover:text-green-800 px-3 py-1 rounded hover:bg-green-100 transition-colors flex items-center gap-1 text-sm"
            >
              <Save size={16} />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="text-red-600 hover:text-red-800 px-3 py-1 rounded hover:bg-red-100 transition-colors flex items-center gap-1 text-sm"
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        )}
      </div>

      {!isEditing ? (
        // View Mode - Left Aligned and Compact
        <div className="text-left">
          {/* Logo and Company Name Row */}
          <div className="flex items-center gap-4 mb-2">
            {company.logo && (
              <img 
                src={company.logo} 
                alt="Company Logo" 
                className="h-16 w-16 object-contain rounded-lg" 
              />
            )}
            <h1 className="text-3xl font-bold text-gray-800">{company.name}</h1>
          </div>

          {/* Company Details - Compact */}
          <div className="text-sm text-gray-600 space-y-0.5">
            <p>{company.address}</p>
            <p className="italic text-gray-500">{company.specialising}</p>
            <p>
              <span className="font-medium">Phone:</span> {company.phone} | 
              <span className="font-medium"> Email:</span> {company.email}
            </p>
            {company.gst && (
              <p><span className="font-medium">GST:</span> {company.gst}</p>
            )}
          </div>
        </div>
      ) : (
        // Edit Mode
        <div className="space-y-3 max-w-2xl">
          {/* Logo Upload */}
          <div className="flex items-center gap-4">
            {formData.logo && (
              <img 
                src={formData.logo} 
                alt="Company Logo Preview" 
                className="h-16 w-16 object-contain border rounded-lg" 
              />
            )}
            <label className="cursor-pointer bg-blue-50 hover:bg-blue-100 text-blue-600 px-4 py-2 rounded border border-blue-300 flex items-center gap-2 text-sm transition-colors">
              <Upload size={16} />
              {formData.logo ? "Change Logo" : "Upload Logo"}
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Company Name */}
          <input
            type="text"
            placeholder="Company Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-xl"
          />

          {/* Address */}
          <input
            type="text"
            placeholder="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Specialization */}
          <input
            type="text"
            placeholder="Specialization"
            value={formData.specialising}
            onChange={(e) => setFormData({ ...formData, specialising: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 italic"
          />

          {/* Phone and Email - Side by Side */}
          <div className="grid grid-cols-2 gap-3">
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* GST */}
          <input
            type="text"
            placeholder="GST Number"
            value={formData.gst}
            onChange={(e) => setFormData({ ...formData, gst: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      )}
    </>
  );
};

export default CompanyHeader;