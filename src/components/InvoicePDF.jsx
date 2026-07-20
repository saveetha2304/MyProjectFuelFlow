import React from 'react';

export const downloadInvoice = (item, profile = {}) => {
  const isBooking = !!item.booking_date;
  const id = item.id;
  const date = isBooking ? item.booking_date : new Date(item.created_at).toLocaleDateString();
  const quantity = item.quantity;
  const amount = item.amount;
  const fuelType = item.fuel_type.toUpperCase();
  const pricePerLitre = (amount / quantity).toFixed(2);
  const paymentMethod = item.payment_method || 'Online';
  const name = profile.name || 'Sarah Connor';
  const email = profile.email || 'user@fuelflow.com';
  const phone = profile.phone || '+1 (555) 0144';
  const txnId = item.transaction_id || `TXN-${Math.floor(100000 + Math.random() * 900000)}`;

  const printWindow = window.open('', '_blank', 'width=800,height=900');
  printWindow.document.write(`
    <html>
      <head>
        <title>Invoice - ${id}</title>
        <style>
          body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #333;
            margin: 0;
            padding: 40px;
            background-color: #fff;
          }
          .invoice-box {
            max-width: 800px;
            margin: auto;
            border: 1px solid #eee;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.05);
            padding: 30px;
            border-radius: 8px;
          }
          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 2px solid #f97316;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          .logo {
            font-size: 24px;
            font-weight: bold;
            color: #0b1120;
          }
          .logo span {
            color: #f97316;
          }
          .invoice-title {
            font-size: 28px;
            font-weight: 800;
            color: #0b1120;
            margin: 0;
          }
          .details-grid {
            display: grid;
            grid-template-cols: 1fr 1fr;
            gap: 20px;
            margin-bottom: 40px;
          }
          .details-block h4 {
            margin: 0 0 8px 0;
            color: #f97316;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          }
          .details-block p {
            margin: 3px 0;
            font-size: 14px;
            color: #555;
          }
          .invoice-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 40px;
          }
          .invoice-table th {
            background-color: #0b1120;
            color: #fff;
            text-align: left;
            padding: 12px;
            font-size: 13px;
            text-transform: uppercase;
          }
          .invoice-table td {
            padding: 12px;
            border-bottom: 1px solid #eee;
            font-size: 14px;
          }
          .invoice-table tr:last-child td {
            border-bottom: none;
          }
          .summary-box {
            float: right;
            width: 300px;
            margin-top: 20px;
          }
          .summary-row {
            display: flex;
            justify-content: space-between;
            padding: 8px 0;
            font-size: 14px;
          }
          .summary-row.total {
            border-top: 2px solid #f97316;
            font-weight: bold;
            font-size: 18px;
            color: #0b1120;
            padding-top: 12px;
          }
          .footer {
            clear: both;
            margin-top: 80px;
            border-top: 1px solid #eee;
            padding-top: 20px;
            text-align: center;
            font-size: 12px;
            color: #888;
          }
          .qrcode {
            margin-top: 15px;
            font-family: monospace;
            padding: 8px;
            border: 1px dashed #ccc;
            display: inline-block;
            font-size: 11px;
            color: #666;
            background: #fafafa;
          }
          @media print {
            body { padding: 0; }
            .invoice-box { border: none; box-shadow: none; padding: 0; }
          }
        </style>
      </head>
      <body>
        <div className="invoice-box">
          <div className="header">
            <div className="logo">FUEL <span>FLOW</span></div>
            <div>
              <h2 className="invoice-title">INVOICE</h2>
              <p style="margin:5px 0 0 0; text-align:right; font-size:12px; color:#666;">ID: ${id}</p>
            </div>
          </div>

          <div className="details-grid">
            <div className="details-block">
              <h4>Billed To:</h4>
              <p><strong>${name}</strong></p>
              <p>${email}</p>
              <p>${phone}</p>
            </div>
            <div className="details-block" style="text-align: right;">
              <h4>Details:</h4>
              <p><strong>Date:</strong> ${date}</p>
              <p><strong>Payment Status:</strong> Paid</p>
              <p><strong>Payment Method:</strong> ${paymentMethod}</p>
              <p><strong>Txn ID:</strong> ${txnId}</p>
            </div>
          </div>

          <table className="invoice-table">
            <thead>
              <tr>
                <th>Item Description</th>
                <th style="text-align: right;">Price per Litre</th>
                <th style="text-align: right;">Quantity (L)</th>
                <th style="text-align: right;">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Smart Fuel Provisioning (${fuelType})</strong><br><span style="font-size:11px; color:#888;">AI-optimised flow rate pumping</span></td>
                <td style="text-align: right;">₹${pricePerLitre}</td>
                <td style="text-align: right;">${quantity} L</td>
                <td style="text-align: right;">₹${amount.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>

          <div className="summary-box">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>₹${amount.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>GST (0% - Promotional):</span>
              <span>₹0.00</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <span>₹${amount.toFixed(2)}</span>
            </div>
            <div style="text-align: right;">
              <div className="qrcode">
                SCAN TO FILL<br>
                ${item.qr_code || `BK-${id}`}
              </div>
            </div>
          </div>

          <div className="footer">
            <p>Thank you for choosing FUEL FLOW. Drive safely!</p>
            <p>FUEL FLOW Technologies Inc. | Tesla Boulevard, CA | support@fuelflow.com</p>
          </div>
        </div>
        <script>
          window.onload = function() {
            window.print();
          }
        </script>
      </body>
    </html>
  `);
  printWindow.document.close();
};

export default downloadInvoice;
