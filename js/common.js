function receipt(member) {
    const html = `
    <!doctype html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Vargani Receipt</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                padding: 30px;
                font-family: Arial, Helvetica, sans-serif;
                background: #f5f5f5;
                color: #222;
            }

            .receipt {
                width: 100%;
                max-width: 600px;
                margin: 0 auto;
                background: #fff;
                border: 2px solid #d6a23a;
                border-radius: 10px;
                padding: 30px;
                box-shadow: 0 3px 12px rgba(0,0,0,0.08);
            }

            .header {
                text-align: center;
                margin-bottom: 20px;
            }

            .header h2 {
                margin: 0 0 8px;
                color: #9b5e00;
                font-size: 25px;
            }

            .header p {
                margin: 0;
                color: #666;
                font-size: 14px;
            }

            .divider {
                border: 0;
                border-top: 1px solid #ddd;
                margin: 20px 0;
            }

            .row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 20px;
                padding: 12px 0;
                border-bottom: 1px dashed #ccc;
                font-size: 15px;
            }

            .row span {
                color: #666;
            }

            .row b {
                text-align: right;
                color: #222;
                word-break: break-word;
            }

            .amount {
                font-size: 20px;
                color: #9b5e00 !important;
            }

            .footer {
                text-align: center;
                margin-top: 25px;
                color: #555;
                line-height: 1.6;
            }

            .footer strong {
                color: #9b5e00;
                font-size: 16px;
            }

            .print-btn {
                display: block;
                margin: 20px auto 0;
                padding: 10px 22px;
                border: none;
                border-radius: 6px;
                background: #9b5e00;
                color: #fff;
                font-size: 14px;
                cursor: pointer;
            }

            @media print {
                body {
                    padding: 0;
                    background: #fff;
                }

                .receipt {
                    max-width: 100%;
                    border: 2px solid #d6a23a;
                    box-shadow: none;
                }

                .print-btn {
                    display: none;
                }
            }
        </style>
    </head>

    <body>

        <div class="receipt">

            <div class="header">
                <h2>Ganpati Utsav</h2>
                <p>Vargani Receipt</p>
            </div>

            <hr class="divider">

            <div class="row">
                <span>Receipt No.</span>
                <b>${esc(member.id || member.receiptNo || "-")}</b>
            </div>

            <div class="row">
                <span>Member Name</span>
                <b>${esc(member.name || "-")}</b>
            </div>

            <div class="row">
                <span>Flat No.</span>
                <b>${esc(member.flat || "-")}</b>
            </div>

            <div class="row">
                <span>Amount</span>
                <b class="amount">${money(member.amount)}</b>
            </div>

            <div class="row">
                <span>Date</span>
                <b>${esc(member.date || "-")}</b>
            </div>

            <div class="row">
                <span>Payment Mode</span>
                <b>${esc(member.mode || "-")}</b>
            </div>

            <div class="footer">
                Thank you for your contribution 🙏
                <br>
                <strong>Ganpati Bappa Morya!</strong>
            </div>

            <button class="print-btn" onclick="window.print()">
                Print Receipt
            </button>

        </div>

    </body>
    </html>
    `;

    const w = window.open("", "_blank");

    if (!w) {
        alert("Please allow pop-ups to print the receipt.");
        return;
    }

    w.document.open();
    w.document.write(html);
    w.document.close();

    w.onload = function () {
        setTimeout(() => {
            w.print();
        }, 300);
    };
}


function viewBill(expense) {

    if (!expense || !expense.photo) {
        alert("No bill/photo uploaded.");
        return;
    }

    const html = `
    <!doctype html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>Bill - ${esc(expense.title || "Bill")}</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                padding: 25px;
                font-family: Arial, Helvetica, sans-serif;
                background: #f5f5f5;
                color: #222;
            }

            .bill-container {
                width: 100%;
                max-width: 900px;
                margin: auto;
                background: #fff;
                padding: 25px;
                border-radius: 10px;
                box-shadow: 0 3px 12px rgba(0,0,0,0.08);
            }

            h2 {
                margin: 0 0 8px;
                color: #9b5e00;
            }

            .details {
                color: #666;
                margin-bottom: 20px;
            }

            .bill-image {
                display: block;
                width: 100%;
                max-width: 100%;
                max-height: 75vh;
                object-fit: contain;
                margin: auto;
                border: 1px solid #ddd;
                border-radius: 6px;
            }

            .print-btn {
                display: block;
                margin: 20px auto 0;
                padding: 10px 22px;
                border: none;
                border-radius: 6px;
                background: #9b5e00;
                color: #fff;
                cursor: pointer;
            }

            @media print {
                body {
                    padding: 0;
                    background: #fff;
                }

                .bill-container {
                    max-width: 100%;
                    box-shadow: none;
                }

                .print-btn {
                    display: none;
                }

                .bill-image {
                    max-height: none;
                }
            }
        </style>
    </head>

    <body>

        <div class="bill-container">

            <h2>${esc(expense.title || "Bill")}</h2>

            <div class="details">
                ${esc(expense.date || "-")}
                &nbsp; • &nbsp;
                ${money(expense.amount)}
            </div>

            <img
                src="${expense.photo}"
                class="bill-image"
                alt="Bill"
            >

            <button class="print-btn" onclick="window.print()">
                Print Bill
            </button>

        </div>

    </body>
    </html>
    `;

    const w = window.open("", "_blank");

    if (!w) {
        alert("Please allow pop-ups to view the bill.");
        return;
    }

    w.document.open();
    w.document.write(html);
    w.document.close();
}