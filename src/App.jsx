import React, { useState, useCallback, useRef } from "react";
import CompanyHeader from "./components/CompanyHeader";
import CustomerDetails from "./components/CustomerDetails";
import InvoiceDetails from "./components/InvoiceDetails";
import ItemTable from "./components/ItemTable";
import TotalsSection from "./components/TotalsSection";
import BankDetails from "./components/BankDetails";
import SignatureBox from "./components/SignatureBox";
import PrintPreview from "./components/PrintPreview";
import { MenuItems } from "@headlessui/react";

function App() {
  const [company, setCompany] = useState({
    name: "My Company Pvt Ltd",
    address: "123 Main St, City, State",
    specialising: "Electronics",
    phone: "+91-9876543210",
    email: "info@mycompany.com",
    gst: "27ABCDE1234F1Z5",
    logo: null
  });

  const [billTo, setBillTo] = useState({
    name: "Customer Name",
    address: "456 Customer St, City",
    gst: "27ZZZZZ9876X1Z2"
  });

  const [shipTo, setShipTo] = useState({
    name: "Customer Name",
    address: "456 Customer St, City",
    gst: ""
  });

  const [invoice, setInvoice] = useState({
    number: "INV/2025-26/001",
    date: "2025-10-07",
    vehicleId: "MH01AB1234"
  });

  const [bank, setBank] = useState({
    name: "HDFC Bank",
    account: "1234567890",
    ifsc: "HDFC0001234",
    branch: "Main Branch"
  });

  const [signatures, setSignatures] = useState({
    companySign: null,
    customerSign: null
  });

  const [totals, setTotals] = useState({
    subtotal: 0
  });

  const [isPreview, setIsPreview] = useState(false);
  const componentRef = useRef();

  // Handler for receiving the subtotal number from ItemTable
  const handleSetSubtotal = useCallback((newSubtotal) => {
    setTotals(prevTotals => ({
        ...prevTotals,
        subtotal: newSubtotal
    }));
  }, []);
  // Handlers for updating customer details
  const handleUpdateBillTo = (updatedBillTo) => {
    setBillTo(updatedBillTo);
  };

  const handleUpdateShipTo = (updatedShipTo) => {
    setShipTo(updatedShipTo);
  };

  // Handler for updating company details
  const handleUpdateCompany = (updatedCompany) => {
    setCompany(updatedCompany);
  };

  // Handler for updating invoice details
  const handleUpdateInvoice = (updatedInvoice) => {
    setInvoice(updatedInvoice);
  };

  // Handlers for updating signatures
  const handleUpdateCompanySign = (sign) => {
    setSignatures({ ...signatures, companySign: sign });
  };

  const handleUpdateCustomerSign = (sign) => {
    setSignatures({ ...signatures, customerSign: sign });
  };

  // Handlers for bank details update
  const handleUpdateBank = (updatedBank) => {
    setBank(updatedBank);
  };

  // Handlers for preview/print toggle function
  const togglePreview = () => {
    setIsPreview(prev => !prev);
  };

  // Needed to be implemented
  const invoiceData =() => {
    return {
      company,
      billTo,
      shipTo,
      invoice,
      items: [],
      totals,
      bank,
      signatures
    };
  }

  if (isPreview) {
    return (
      <PrintPreview
        invoiceData={invoiceData}
        // componentRef={componentRef}
        togglePreview={togglePreview}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md mt-6">
      {/* Combined Header and Invoice Details Section */}
      <div className="border-b-2 border-gray-400 pb-3 mb-4 flex gap-6">
        <div className="w-1/2">
          <CompanyHeader company={company} onUpdateCompany={handleUpdateCompany} />
        </div>
        <div className="w-1/2">
          <InvoiceDetails invoice={invoice} onUpdateInvoice={handleUpdateInvoice} />
        </div>
      </div>

      <CustomerDetails 
        billTo={billTo} 
        shipTo={shipTo}
        onUpdateBillTo={handleUpdateBillTo}
        onUpdateShipTo={handleUpdateShipTo}
      />

      <ItemTable setTotals={handleSetSubtotal} />

      <div className="mt-4 border-t-2 border-gray-300 pt-4 flex gap-8">
        <div classname="w-1/2">
          <BankDetails bank={bank} onUpdateBank={handleUpdateBank} />
        </div>
        <div className="w-2/3 border-l-2 border-gray-300 pl-8 flex justify-end">
          <TotalsSection totals={totals} />
        </div>
      </div>

      <SignatureBox 
        companySign={signatures.companySign} 
        customerSign={signatures.customerSign}
        onUpdateCompanySign={handleUpdateCompanySign}
        onUpdateCustomerSign={handleUpdateCustomerSign}
      />

      <div className="flex item-center justify-center mt-6">
        <button
          onClick={togglePreview}
          className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-md"
        >
          Preview & Print to PDF
        </button>
      </div>
    </div>
  );
}

export default App;