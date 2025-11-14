import React, { useState } from "react";
import { Edit2, Save, X, Plus, User } from "lucide-react";

const CustomerDetails = ({ billTo, shipTo, onUpdateBillTo, onUpdateShipTo }) => {
  const [isEditingBill, setIsEditingBill] = useState(false);
  const [isEditingShip, setIsEditingShip] = useState(false);
  const [billForm, setBillForm] = useState(billTo);
  const [shipForm, setShipForm] = useState(shipTo);

  const handleBillEdit = () => {
    setBillForm(billTo);
    setIsEditingBill(true);
  };

  const handleShipEdit = () => {
    setShipForm(shipTo);
    setIsEditingShip(true);
  };

  const handleBillSave = () => {
    onUpdateBillTo(billForm);
    setIsEditingBill(false);
  };

  const handleShipSave = () => {
    onUpdateShipTo(shipForm);
    setIsEditingShip(false);
  };

  const handleBillCancel = () => {
    setBillForm(billTo);
    setIsEditingBill(false);
  };

  const handleShipCancel = () => {
    setShipForm(shipTo);
    setIsEditingShip(false);
  };

  const copyBillToShip = () => {
    setShipForm(billTo);
    onUpdateShipTo(billTo);
  };

  return (
    <div className="grid grid-cols-2 gap-6 mb-4">
      {/* Bill To Section */}
      <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <User size={18} className="text-blue-600" />
            Bill To:
          </h2>
          {!isEditingBill ? (
            <button
              onClick={handleBillEdit}
              className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-100 transition-colors"
              title="Edit Bill To"
            >
              <Edit2 size={18} />
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleBillSave}
                className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-100 transition-colors"
                title="Save"
              >
                <Save size={18} />
              </button>
              <button
                onClick={handleBillCancel}
                className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-100 transition-colors"
                title="Cancel"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {!isEditingBill ? (
          <div className="space-y-1">
            <p className="font-medium text-gray-800">{billTo.name || "Not set"}</p>
            <p className="text-gray-600 text-sm">{billTo.address || "Address not set"}</p>
            {billTo.gst && <p className="text-gray-600 font-semibold text-sm">GST: {billTo.gst}</p>}
          </div>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Customer Name"
              value={billForm.name}
              onChange={(e) => setBillForm({ ...billForm, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Address"
              value={billForm.address}
              onChange={(e) => setBillForm({ ...billForm, address: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows="3"
            />
            <input
              type="text"
              placeholder="GST Number (optional)"
              value={billForm.gst}
              onChange={(e) => setBillForm({ ...billForm, gst: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}
      </div>

      {/* Ship To Section */}
      <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-lg flex items-center gap-2">
            <User size={18} className="text-green-600" />
            Ship To:
          </h2>

          {!isEditingShip && (
            <button
              onClick={copyBillToShip}
              className="text-xs text-blue-600 hover:text-blue-800 rounded hover:bg-blue-100 flex border border-blue-200 rounded-lg p-1"
            >
              <Plus size={12} />
              Copy Bill To
            </button>
          )}

          {!isEditingShip ? (
            <button
              onClick={handleShipEdit}
              className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-100 transition-colors"
              title="Edit Ship To"
            >
              <Edit2 size={18} />
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleShipSave}
                className="text-green-600 hover:text-green-800 p-1 rounded hover:bg-green-100 transition-colors"
                title="Save"
              >
                <Save size={18} />
              </button>
              <button
                onClick={handleShipCancel}
                className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-100 transition-colors"
                title="Cancel"
              >
                <X size={18} />
              </button>
            </div>
          )}
        </div>

        {!isEditingShip ? (
          <div className="space-y-1">
            <p className="font-medium text-gray-800">{shipTo.name || "Not set"}</p>
            <p className="text-gray-600 text-sm">{shipTo.address || "Address not set"}</p>
            {shipTo.gst && <p className="text-gray-600 font-semibold text-sm">GST: {shipTo.gst}</p>}
          </div>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Customer Name"
              value={shipForm.name}
              onChange={(e) => setShipForm({ ...shipForm, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Address"
              value={shipForm.address}
              onChange={(e) => setShipForm({ ...shipForm, address: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows="3"
            />
            <input
              type="text"
              placeholder="GST Number (optional)"
              value={shipForm.gst}
              onChange={(e) => setShipForm({ ...shipForm, gst: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerDetails;