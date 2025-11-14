import React, { useState } from "react";

// Helper function to convert numbers to words (Indian format)
const numberToWords = (num) => {
  if (num === 0) return "Zero Rupees Only";
  const a = [
    "", "One", "Two", "Three", "Four", "Five", "Six",
    "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
    "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen"
  ];
  const b = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty",
    "Sixty", "Seventy", "Eighty", "Ninety"
  ];
  const inWords = (n) => {
    if (n < 20) return a[n];
    if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? " " + a[n % 10] : "");
    if (n < 1000) return a[Math.floor(n / 100)] + " Hundred" + (n % 100 ? " " + inWords(n % 100) : "");
    if (n < 100000) return inWords(Math.floor(n / 1000)) + " Thousand" + (n % 1000 ? " " + inWords(n % 1000) : "");
    if (n < 10000000) return inWords(Math.floor(n / 100000)) + " Lakh" + (n % 100000 ? " " + inWords(n % 100000) : "");
    return inWords(Math.floor(n / 10000000)) + " Crore" + (n % 10000000 ? " " + inWords(n % 10000000) : "");
  };
  const integerPart = Math.floor(num);
  const fractionPart = Math.round((num - integerPart) * 100);
  let words = inWords(integerPart) + " Rupees";
  if (fractionPart > 0) words += " and " + inWords(fractionPart) + " Paise";
  return words + " Only";
};

const TotalsSection = ({ totals }) => {
  const {subtotal} = totals;
  const [gstType, setGstType] = useState("cgst_sgst"); // "cgst_sgst" or "igst"
  const [gstRate, setGstRate] = useState(18); // Default 18% (will be split for CGST/SGST)
  const [isEditingRates, setIsEditingRates] = useState(false);

  // Calculate GST amounts based on type and rate
  let cgstAmount = 0;
  let sgstAmount = 0;
  let igstAmount = 0;
  let totalGst = 0;

  if (gstType === "cgst_sgst") {
    // CGST and SGST are each half of the total GST rate
    cgstAmount = parseFloat((subtotal * gstRate / 200).toFixed(2));
    sgstAmount = cgstAmount;
    totalGst = cgstAmount + sgstAmount;
  } else {
    // IGST is the full rate
    igstAmount = parseFloat((subtotal * gstRate / 100).toFixed(2));
    totalGst = igstAmount;
  }

  const idmTotal = subtotal + totalGst;
  const finalTotal = Math.round(idmTotal);
  const round_off = finalTotal -idmTotal;

  const style = {
    value : "text-right font-medium whitespace-nowrap w-32",
    attribute : "text-gray-700 py-1 text-right pr-3 whitespace-nowrap"
  }

  return (
    <div className="w-full">
      {/* GST Type Toggle */}
      <div className="mb-3 flex gap-2 items-center justify-end">
        <button
          onClick={() => setGstType("cgst_sgst")}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            gstType === "cgst_sgst"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          CGST/SGST
        </button>
        <button
          onClick={() => setGstType("igst")}
          className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
            gstType === "igst"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          IGST
        </button>
        
        {/* GST Rate Editor */}
        {isEditingRates ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">
              GST Rate:
            </span>
            <input
              type="number"
              value={gstRate}
              onChange={(e) => setGstRate(parseFloat(e.target.value) || 0)}
              className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
              step="0.1"
              min="0"
            />
            <span className="text-sm">%</span>
            <button
              onClick={() => setIsEditingRates(false)}
              className="px-2 py-1 rounded text-xs font-medium bg-green-500 text-white hover:bg-green-600 transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsEditingRates(true)}
            className="px-3 py-1 rounded text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
          >
            Edit Rate
          </button>
        )}
      </div>

      {/* Totals Table */}
      <div className="space-y-2">
        <table className="text-sm ml-auto">
          <tbody>
            <tr>
              <td className={style.attribute}>Subtotal</td>
              <td className={style.value}>₹ {subtotal.toFixed(2)}</td>
            </tr>
            
            {gstType === "cgst_sgst" ? (
              <>
                <tr>
                  <td className={style.attribute}>CGST ({(gstRate / 2).toFixed(2)}%)</td>
                  <td className={style.value}>₹ {cgstAmount.toFixed(2)}</td>
                </tr>
                <tr>
                  <td className={style.attribute}>SGST ({(gstRate / 2).toFixed(2)}%)</td>
                  <td className={style.value}>₹ {sgstAmount.toFixed(2)}</td>
                </tr>
              </>
            ) : (
              <tr>
                <td className={style.attribute}>IGST ({gstRate}%)</td>
                <td className={style.value}>₹ {igstAmount.toFixed(2)}</td>
              </tr>
            )}
            
            <tr>
              <td className="text-gray-700 py-1 text-right pr-3 whitespace-nowrap">Round Off</td>
              <td className={style.value}>
                {round_off > 0 ? '+' : ''}{round_off.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Total Amount Section */}
        <div className="border-t-2 border-gray-300 pt-3 mt-3">
          <div className="text-right space-y-2">
            <div className="text-sm text-gray-600 font-medium">TOTAL AMOUNT</div>
            <div className="text-3xl font-bold text-gray-900">
              ₹ {finalTotal.toFixed(2)}
            </div>
            <div className="text-xs text-gray-600 italic mt-2 pt-2 border-t">
              {numberToWords(finalTotal)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalsSection;