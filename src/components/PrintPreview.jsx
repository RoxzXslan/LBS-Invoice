import React from 'react';

const PrintPreview = ({ invoiceData, togglePreview }) => {
  const { 
    company, 
    billTo, 
    shipTo, 
    invoice, 
    items, 
    totals, 
    bank, 
    signatures 
  } = invoiceData;
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* CONTROLS SECTION - Hidden during print */}
      <div className="flex justify-between max-w-4xl mx-auto mb-4 p-4 rounded-lg bg-white shadow-lg print:hidden">
        <button
          onClick={togglePreview}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
        >
          ← Back to Edit
        </button>
        
        <button 
          onClick={handlePrint} 
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
        >
          Print / Save as PDF 🖨️
        </button>
      </div>

      {/* PRINTABLE INVOICE AREA */}
      <div className="bg-white p-8 shadow-2xl max-w-4xl mx-auto print:shadow-none">
        
        <h1 className="text-2xl font-bold text-center mb-6">TAX INVOICE</h1>

        {/* Company Header and Invoice Details - Side by Side */}
        <div className="border-b-2 border-gray-400 pb-3 mb-4 flex gap-6">
          {/* Company Header */}
          <div className="w-1/2">
            <div className="flex items-center gap-4 mb-2">
              {company.logo && (
                <img 
                  src={company.logo} 
                  alt="Company Logo" 
                  className="h-16 w-16 object-contain rounded-lg" 
                />
              )}
              <h2 className="text-3xl font-bold text-gray-800">{company.name}</h2>
            </div>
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

          {/* Invoice Details */}
          <div className="w-1/2 flex justify-end">
            <table className="text-sm">
              <tbody>
                <tr>
                  <td className="font-semibold text-gray-700 text-right pr-2 whitespace-nowrap">Invoice No</td>
                  <td className="text-gray-500 pr-3">:</td>
                  <td className="text-gray-800 font-medium">{invoice.number}</td>
                </tr>
                <tr>
                  <td className="font-semibold text-gray-700 text-right pr-2 whitespace-nowrap pt-2">Date</td>
                  <td className="text-gray-500 pr-3 pt-2">:</td>
                  <td className="text-gray-800 font-medium pt-2">{invoice.date}</td>
                </tr>
                <tr>
                  <td className="font-semibold text-gray-700 text-right pr-2 whitespace-nowrap pt-2">Vehicle ID</td>
                  <td className="text-gray-500 pr-3 pt-2">:</td>
                  <td className="text-gray-800 font-medium pt-2">{invoice.vehicleId}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Customer Details */}
        <div className="grid grid-cols-2 gap-6 mb-4">
          <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              Bill To:
            </h3>
            <div className="space-y-1">
              <p className="font-medium text-gray-800">{billTo.name}</p>
              <p className="text-gray-600 text-sm">{billTo.address}</p>
              {billTo.gst && <p className="text-gray-600 text-sm">GST: {billTo.gst}</p>}
            </div>
          </div>
          
          <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              Ship To:
            </h3>
            <div className="space-y-1">
              <p className="font-medium text-gray-800">{shipTo.name}</p>
              <p className="text-gray-600 text-sm">{shipTo.address}</p>
              {shipTo.gst && <p className="text-gray-600 text-sm">GST: {shipTo.gst}</p>}
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-4">
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-3 py-2 text-left">S.No</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Description</th>
                <th className="border border-gray-300 px-3 py-2 text-center">HSN/SAC</th>
                <th className="border border-gray-300 px-3 py-2 text-center">Qty</th>
                <th className="border border-gray-300 px-3 py-2 text-right">Rate</th>
                <th className="border border-gray-300 px-3 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {items && items.length > 0 ? (
                items.map((item, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 px-3 py-2">{index + 1}</td>
                    <td className="border border-gray-300 px-3 py-2">{item.description}</td>
                    <td className="border border-gray-300 px-3 py-2 text-center">{item.hsn}</td>
                    <td className="border border-gray-300 px-3 py-2 text-center">{item.quantity}</td>
                    <td className="border border-gray-300 px-3 py-2 text-right">₹ {item.rate.toFixed(2)}</td>
                    <td className="border border-gray-300 px-3 py-2 text-right">₹ {item.amount.toFixed(2)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="border border-gray-300 px-3 py-2 text-center text-gray-500">
                    No items added
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Bank Details and Totals - Side by Side */}
        <div className="mt-4 border-t-2 border-gray-300 pt-4 flex gap-8">
          {/* Bank Details */}
          <div className="w-1/3">
            <h3 className="font-bold text-lg text-gray-800 border-b pb-2 mb-3">
              Bank Details
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700 w-32">Bank Name:</span>
                <span className="text-gray-800">{bank.name}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700 w-32">Account Number:</span>
                <span className="text-gray-800">{bank.account}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700 w-32">IFSC Code:</span>
                <span className="text-gray-800">{bank.ifsc}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-700 w-32">Branch:</span>
                <span className="text-gray-800">{bank.branch}</span>
              </div>
            </div>
          </div>

          {/* Totals Section */}
          <div className="w-2/3 border-l-2 border-gray-300 pl-8 flex justify-end">
            <div className="w-full">
              <table className="text-sm ml-auto">
                <tbody>
                  <tr>
                    <td className="text-gray-700 py-1 text-right pr-3 whitespace-nowrap">Subtotal</td>
                    <td className="text-right font-medium whitespace-nowrap w-32">₹ {totals.subtotal.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-700 py-1 text-right pr-3 whitespace-nowrap">CGST (9%)</td>
                    <td className="text-right font-medium whitespace-nowrap w-32">₹ {totals.cgst.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-700 py-1 text-right pr-3 whitespace-nowrap">SGST (9%)</td>
                    <td className="text-right font-medium whitespace-nowrap w-32">₹ {totals.sgst.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td className="text-gray-700 py-1 text-right pr-3 whitespace-nowrap">Round Off</td>
                    <td className="text-right font-medium whitespace-nowrap w-32">
                      {totals.round_off > 0 ? '+' : ''}₹ {totals.round_off.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="border-t-2 border-gray-300 pt-3 mt-3 w-full">
                <div className="text-right space-y-2">
                  <div className="text-sm text-gray-600 font-medium">TOTAL AMOUNT</div>
                  <div className="text-3xl font-bold text-gray-900">
                    ₹ {totals.total.toFixed(2)}
                  </div>
                  <div className="text-xs text-gray-600 italic mt-2 pt-2 border-t">
                    {totals.totalInWords || "Zero Rupees Only"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Signatures */}
        <div className="mt-8 border-2 border-gray-300 rounded-lg p-6">
          <div className="flex justify-between gap-8">
            {/* Customer Signature */}
            <div className="w-1/2 text-center">
              <p className="mb-4 font-semibold text-gray-700">Customer Signature</p>
              {signatures.customerSign ? (
                <img 
                  src={signatures.customerSign} 
                  alt="Customer Signature" 
                  className="mx-auto h-20 border-b-2 border-gray-400 px-4" 
                />
              ) : (
                <div className="h-20 border-b-2 border-gray-400"></div>
              )}
            </div>

            <div className="border-l-2 border-gray-300"></div>

            {/* Company Signature */}
            <div className="w-1/2 text-center">
              <p className="mb-4 font-semibold text-gray-700">Company Signature</p>
              {signatures.companySign ? (
                <img 
                  src={signatures.companySign} 
                  alt="Company Signature" 
                  className="mx-auto h-20 border-b-2 border-gray-400 px-4" 
                />
              ) : (
                <div className="h-20 border-b-2 border-gray-400"></div>
              )}
              <p className="mt-2 text-sm text-gray-600">
                {signatures.companySign ? "Authorized Signatory" : ""}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Print-specific styles */}
      <style jsx>{`
        @media print {
          body {
            margin: 0;
            padding: 0;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:shadow-none {
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PrintPreview;