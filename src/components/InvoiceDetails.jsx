import React, { useState } from "react";
import { Edit2, Save, X } from "lucide-react";

const InvoiceDetails = ({ invoice, onUpdateInvoice }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(invoice);

  const handleEdit = () => {
    setFormData(invoice);
    setIsEditing(true);
  };

  const handleSave = () => {
    onUpdateInvoice(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(invoice);
    setIsEditing(false);
  };

  return (
    <>
      {/* Edit Button */}
      <div className="flex justify-end mb-2">
        {!isEditing ? (
          <button
            onClick={handleEdit}
            className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-100 transition-colors flex items-center gap-1 text-sm"
            title="Edit Invoice Details"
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
        // View Mode - Perfect Column Alignment
        <div className="flex justify-end">
          <table className="text-sm">
            <tbody>
              <tr>
                <td className="font-semibold text-gray-600 text-left pr-2 whitespace-nowrap">Invoice No</td>
                <td className="text-gray-500 pr-3">:</td>
                <td className="text-gray-750 font-large">{invoice.number}</td>
              </tr>
              <tr>
                <td className="font-semibold text-gray-600 text-left pr-2 whitespace-nowrap pt-2">Date</td>
                <td className="text-gray-500 pr-3 pt-2">:</td>
                <td className="text-gray-750 font-large pt-2">{invoice.date}</td>
              </tr>
              <tr>
                <td className="font-semibold text-gray-600 text-left pr-2 whitespace-nowrap pt-2">Vehicle ID</td>
                <td className="text-gray-500 pr-3 pt-2">:</td>
                <td className="text-gray-750 font-large pt-2">{invoice.vehicleId}</td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        // Edit Mode
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 text-right">
              Invoice Number
            </label>
            <input
              type="text"
              placeholder="Invoice Number"
              value={formData.number}
              onChange={(e) => setFormData({ ...formData, number: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 text-right">
              Date
            </label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 text-right">
              Vehicle ID
            </label>
            <input
              type="text"
              placeholder="Vehicle ID"
              value={formData.vehicleId}
              onChange={(e) => setFormData({ ...formData, vehicleId: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-right"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default InvoiceDetails;