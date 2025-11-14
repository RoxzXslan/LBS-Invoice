import React, { useState, useEffect } from "react";

const ItemTable = ({ setTotals }) => {
  const [items, setItems] = useState([]);

  const addItem = () => {
    setItems([
      ...items,
      { description: "", hsn: "", qty: 0, qtyunits: "", rate: 0 }
    ]);
  };

  const updateItem = (index, key, value) => {
    const newItems = [...items];

    // Convert qty/rate to numbers
    if (key === "qty" || key === "rate") value = parseFloat(value) || 0;

    // Force HSN to uppercase
    if (key === "hsn") value = value.toUpperCase();

    newItems[index][key] = value;
    setItems(newItems);
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // Lift totals to parent whenever items change
  useEffect(() => {
    const subtotal = items.reduce((sum, item) => sum + item.qty * item.rate, 0);
    setTotals(subtotal);
  }, [items, setTotals]);

  const colWdth = {
    sno: "w-10",
    desp: "w-48",
    hsn: "w-20",
    qty: "w-20",
    qtyunits: "w-20",
    rate: "w-24",
    amount: "w-28",
    action: "w-20",
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full table-auto border border-gray-300 mb-2 text-center">
        <thead className="bg-gray-100">
          <tr>
            <th className={colWdth.sno}>S.No</th>
            <th className={colWdth.desp}>Description</th>
            <th className={colWdth.hsn}>HSN/SAC</th>
            <th className={colWdth.qty}>Qty</th>
            <th className={colWdth.qtyunits}>Units</th>
            <th className={colWdth.rate}>Rate</th>
            <th className={colWdth.amount}>Amount</th>
            <th className={colWdth.action}>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index} className="hover:bg-gray-50">
              <td className={colWdth.sno}>{index + 1}</td>
              
              {/* Description */}
              <td className={colWdth.desp}>
                <input
                  type="text"
                  value={item.description}
                  className="border w-full text-center uppercase"
                  onChange={(e) => updateItem(index, "description", e.target.value)}
                />
              </td>
              
              {/* HSN */}
              <td className={colWdth.hsn}>
                <input
                  type="text"
                  value={item.hsn}
                  className="border w-full text-center uppercase"
                  onChange={(e) => updateItem(index, "hsn", e.target.value)}
                />
              </td>
              
              {/* Qty */}
              <td className={colWdth.qty}>
                <input
                  type="number"
                  value={item.qty}
                  className="border w-full text-center"
                  onChange={(e) => updateItem(index, "qty", e.target.value)}
                />
              </td>
              
              {/* Units */}
              <td className={colWdth.qtyunits}>
                <input
                  type="text"
                  value={item.qtyunits}
                  className="border w-full text-center uppercase"
                  onChange={(e) => updateItem(index, "qtyunits", e.target.value)}
                />
              </td>
              
              {/* Rate - Right Aligned */}
              <td className={`${colWdth.rate} text-right pr-2`}>
                <input
                  type="number"
                  value={item.rate}
                  className="border w-full text-right"
                  onChange={(e) => updateItem(index, "rate", e.target.value)}
                />
              </td>
              
              {/* Amount - Right Aligned */}
              <td className={`${colWdth.amount} text-right pr-2`}>
                {(item.qty * item.rate).toFixed(2)}
              </td>
              
              {/* Action */}
              <td className={colWdth.action}>
                <button
                  onClick={() => removeItem(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={addItem}
        className="px-4 py-2 bg-blue-500 text-white rounded mb-4"
      >
        Add Item
      </button>
    </div>
  );
};

export default ItemTable;
