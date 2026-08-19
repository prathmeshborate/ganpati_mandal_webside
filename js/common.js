// ======================================================
// COMMON.JS
// Ganpati Mandal Website
// NO LOGIN / AUTHENTICATION
// ======================================================


// ======================================================
// YEAR SETTINGS
// ======================================================

const CURRENT_YEAR =
    new Date().getFullYear();

const START_YEAR =
    2011;

const END_YEAR =
    CURRENT_YEAR + 2;


// ======================================================
// SELECTED YEAR
// ======================================================

let selectedYear =
    localStorage.getItem(
        "ganpati_selected_year"
    ) ||
    String(CURRENT_YEAR);


// ======================================================
// VALIDATE YEAR
// ======================================================

function validateSelectedYear() {

    const year =
        Number(selectedYear);


    if (
        !Number.isInteger(year) ||
        year < START_YEAR ||
        year > END_YEAR
    ) {

        selectedYear =
            String(CURRENT_YEAR);


        localStorage.setItem(
            "ganpati_selected_year",
            selectedYear
        );

    }

}


validateSelectedYear();


window.selectedYear =
    selectedYear;


// ======================================================
// CHANGE YEAR
// ======================================================

function changeYear(year) {

    year =
        String(year);


    const numericYear =
        Number(year);


    if (
        !Number.isInteger(numericYear) ||
        numericYear < START_YEAR ||
        numericYear > END_YEAR
    ) {

        alert(
            `Please select a year between ${START_YEAR} and ${END_YEAR}.`
        );

        return;

    }


    selectedYear =
        year;


    window.selectedYear =
        year;


    localStorage.setItem(
        "ganpati_selected_year",
        year
    );


    location.reload();

}


window.changeYear =
    changeYear;


// ======================================================
// AVAILABLE YEARS
// ======================================================

function getAvailableYears() {

    const years = [];


    for (
        let year = END_YEAR;
        year >= START_YEAR;
        year--
    ) {

        years.push(
            String(year)
        );

    }


    return years;

}


// ======================================================
// MONEY
// ======================================================

function money(value) {

    return (
        "₹" +
        Number(value || 0)
            .toLocaleString("en-IN")
    );

}


window.money =
    money;


// ======================================================
// TODAY
// ======================================================

function today() {

    return new Date()
        .toISOString()
        .split("T")[0];

}


window.today =
    today;


// ======================================================
// ESCAPE HTML
// ======================================================

function esc(value) {

    return String(value ?? "")
        .replace(
            /[&<>"']/g,
            function (m) {

                return {

                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#039;"

                }[m];

            }
        );

}


window.esc =
    esc;


// ======================================================
// HEADER
// ======================================================

// ======================================================
// HEADER
// ======================================================

function renderHeader() {

    const header =
        document.getElementById(
            "siteHeader"
        );


    if (!header) {

        return;

    }


    const years =
        getAvailableYears();


    header.innerHTML = `

        <div class="header-inner">


            <!-- ==========================================
                 BRAND
            ========================================== -->

            <div class="brand">

                <div class="brand-icon">

    <img
        src="images/logo.png"
        alt="युवा परिवर्तन सार्वजनिक गणेशोत्सव मंडळ Logo"
    >

</div>

                <div>

                    <h1>

                        युवा परिवर्तन सार्वजनिक
                        गणेशोत्सव मंडळ

                    </h1>


                    <small>

                        ${esc(selectedYear)}
                        • Ganpati Accounts

                    </small>

                </div>

            </div>


            <!-- ==========================================
                 NAVIGATION
            ========================================== -->

            <nav class="topnav">


                <!-- DASHBOARD -->

                <a
                    href="index.html"
                >

                    Dashboard

                </a>


                <!-- MEMBERS -->

                <a
                    href="members.html"
                >

                    Members

                </a>


                <!-- ======================================
                     ADD VARGANI - PROTECTED
                ======================================= -->

                <a
                    href="add-member.html"
                    onclick="
                        return handleAdminPageClick(
                            event,
                            'add-member.html'
                        );
                    "
                >

                    Add Vargani

                </a>


                <!-- EXPENSES -->

                <a
                    href="expenses.html"
                >

                    Expenses

                </a>


                <!-- ======================================
                     ADD EXPENSE - PROTECTED
                ======================================= -->

                <a
                    href="add-expense.html"
                    onclick="
                        return handleAdminPageClick(
                            event,
                            'add-expense.html'
                        );
                    "
                >

                    Add Expense

                </a>


            </nav>


            <!-- ==========================================
                 YEAR SELECTOR
            ========================================== -->

            <div class="year-selector">


                <label
                    for="yearSelect"
                >

                    Year

                </label>


                <select
                    id="yearSelect"
                    onchange="changeYear(this.value)"
                >

                    ${years.map(
                        function(year) {

                            return `

                                <option
                                    value="${esc(year)}"
                                    ${
                                        year === selectedYear
                                            ? "selected"
                                            : ""
                                    }
                                >

                                    ${esc(year)}

                                </option>

                            `;

                        }
                    ).join("")}

                </select>


            </div>


        </div>

    `;

}

// ======================================================
// RECEIPT
// ======================================================

function receipt(member) {

    const html = `

<!doctype html>

<html>

<head>

<meta charset="UTF-8">

<title>
Vargani Receipt
</title>

<style>

* {
    box-sizing: border-box;
}

body {

    margin: 0;
    padding: 30px;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    background: #f5f5f5;

    color: #222;
}

.receipt {

    width: 100%;
    max-width: 600px;

    margin: 0 auto;

    background: #fff;

    border:
        2px solid
        #d6a23a;

    border-radius: 10px;

    padding: 30px;

    box-shadow:
        0 3px 12px
        rgba(0,0,0,0.08);
}

.header {

    text-align: center;

    margin-bottom: 20px;
}

.header h2 {

    margin:
        0 0 8px;

    color:
        #9b5e00;

    font-size: 25px;
}

.header p {

    margin: 0;

    color: #666;

    font-size: 14px;
}

.divider {

    border: 0;

    border-top:
        1px solid #ddd;

    margin:
        20px 0;
}

.row {

    display: flex;

    justify-content:
        space-between;

    align-items:
        center;

    gap: 20px;

    padding:
        12px 0;

    border-bottom:
        1px dashed #ccc;

    font-size: 15px;
}

.row span {
    color: #666;
}

.row b {

    text-align: right;

    color: #222;

    word-break:
        break-word;
}

.amount {

    font-size: 20px;

    color:
        #9b5e00 !important;
}

.footer {

    text-align: center;

    margin-top: 25px;

    color: #555;

    line-height: 1.6;
}

.footer strong {

    color:
        #9b5e00;

    font-size: 16px;
}

.print-btn {

    display: block;

    margin:
        20px auto 0;

    padding:
        10px 22px;

    border: none;

    border-radius: 6px;

    background:
        #9b5e00;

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

        border:
            2px solid
            #d6a23a;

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

        <h2>
            Ganpati Utsav
        </h2>

        <p>
            Vargani Receipt
        </p>

    </div>


    <hr class="divider">


    <div class="row">

        <span>
            Receipt No.
        </span>

        <b>
            ${esc(
                member.id ||
                member.receiptNo ||
                "-"
            )}
        </b>

    </div>


    <div class="row">

        <span>
            Member Name
        </span>

        <b>
            ${esc(
                member.name ||
                "-"
            )}
        </b>

    </div>


    <div class="row">

        <span>
            Flat No.
        </span>

        <b>
            ${esc(
                member.flat ||
                "-"
            )}
        </b>

    </div>


    <div class="row">

        <span>
            Amount
        </span>

        <b class="amount">
            ${money(member.amount)}
        </b>

    </div>


    <div class="row">

        <span>
            Date
        </span>

        <b>
            ${esc(
                member.date ||
                "-"
            )}
        </b>

    </div>


    <div class="row">

        <span>
            Payment Mode
        </span>

        <b>
            ${esc(
                member.mode ||
                "-"
            )}
        </b>

    </div>


    <div class="footer">

        Thank you for your contribution 🙏

        <br>

        <strong>
            Ganpati Bappa Morya!
        </strong>

    </div>


    <button
        class="print-btn"
        onclick="window.print()"
    >
        Print Receipt
    </button>

</div>

</body>

</html>
`;


    const w =
        window.open(
            "",
            "_blank"
        );


    if (!w) {

        alert(
            "Please allow pop-ups to print the receipt."
        );

        return;

    }


    w.document.open();

    w.document.write(html);

    w.document.close();


    w.onload = function () {

        setTimeout(
            function () {

                w.print();

            },
            300
        );

    };

}


window.receipt =
    receipt;


// ======================================================
// VIEW BILL
// ======================================================

function viewBill(expense) {

    if (
        !expense ||
        !expense.photo
    ) {

        alert(
            "No bill/photo uploaded."
        );

        return;

    }


    const html = `

<!doctype html>

<html>

<head>

<meta charset="UTF-8">

<title>
Bill - ${esc(expense.title || "Bill")}
</title>

<style>

* {
    box-sizing: border-box;
}

body {

    margin: 0;

    padding: 25px;

    font-family:
        Arial,
        Helvetica,
        sans-serif;

    background:
        #f5f5f5;

    color:
        #222;
}

.bill-container {

    width: 100%;

    max-width: 900px;

    margin: auto;

    background: #fff;

    padding: 25px;

    border-radius: 10px;

    box-shadow:
        0 3px 12px
        rgba(0,0,0,0.08);
}

h2 {

    margin:
        0 0 8px;

    color:
        #9b5e00;
}

.details {

    color:
        #666;

    margin-bottom:
        20px;
}

.bill-image {

    display: block;

    width: 100%;

    max-width: 100%;

    max-height: 75vh;

    object-fit: contain;

    margin: auto;

    border:
        1px solid #ddd;

    border-radius: 6px;
}

.print-btn {

    display: block;

    margin:
        20px auto 0;

    padding:
        10px 22px;

    border: none;

    border-radius: 6px;

    background:
        #9b5e00;

    color:
        #fff;

    cursor:
        pointer;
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

    <h2>
        ${esc(
            expense.title ||
            "Bill"
        )}
    </h2>


    <div class="details">

        ${esc(
            expense.date ||
            "-"
        )}

        &nbsp; • &nbsp;

        ${money(
            expense.amount
        )}

    </div>


    <img
        src="${esc(
            expense.photo
        )}"
        class="bill-image"
        alt="Bill"
    >


    <button
        class="print-btn"
        onclick="window.print()"
    >
        Print Bill
    </button>

</div>

</body>

</html>
`;


    const w =
        window.open(
            "",
            "_blank"
        );


    if (!w) {

        alert(
            "Please allow pop-ups to view the bill."
        );

        return;

    }


    w.document.open();

    w.document.write(html);

    w.document.close();

}


window.viewBill =
    viewBill;


// ======================================================
// START HEADER
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        renderHeader();

    }
);

// ======================================================
// ADMIN PIN MODAL
// Ganpati Mandal Website
// ======================================================

const ADMIN_PIN_KEY =
    "ganpati_admin_pin";


const DEFAULT_ADMIN_PIN =
    "143728";


let adminTargetPage =
    "";


// ======================================================
// GET ADMIN PIN
// ======================================================

function getAdminPin() {

    return (
        localStorage.getItem(
            ADMIN_PIN_KEY
        ) ||
        DEFAULT_ADMIN_PIN
    );

}


// ======================================================
// CHECK ADMIN SESSION
// ======================================================

function isAdminVerified() {

    return (
        sessionStorage.getItem(
            "ganpati_admin_verified"
        ) === "true"
    );

}


// ======================================================
// OPEN ADMIN PIN DIALOG
// ======================================================

function openAdminPinDialog(page) {

    adminTargetPage =
        page;


    const existing =
        document.getElementById(
            "adminPinModal"
        );


    if (existing) {

        existing.remove();

    }


    const modal =
        document.createElement(
            "div"
        );


    modal.id =
        "adminPinModal";


    modal.innerHTML = `

        <div class="admin-modal-overlay">

            <div
                class="admin-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="adminPinTitle"
            >

                <!-- ICON -->

                <div class="admin-modal-icon">

                    🔐

                </div>


                <!-- TITLE -->

                <h2 id="adminPinTitle">

                    Admin Access

                </h2>


                <p class="admin-modal-subtitle">

                    Enter Admin PIN to continue

                </p>


                <!-- PIN FIELD -->

                <div class="admin-pin-wrapper">

                    <input
                        type="password"
                        id="adminPinInput"
                        class="admin-pin-input"
                        placeholder="Enter PIN"
                        inputmode="numeric"
                        maxlength="8"
                        autocomplete="off"
                    >


                    <button
                        type="button"
                        id="toggleAdminPin"
                        class="admin-pin-toggle"
                        aria-label="Show PIN"
                    >

                        👁️

                    </button>

                </div>


                <!-- ERROR -->

                <div
                    id="adminPinError"
                    class="admin-pin-error"
                ></div>


                <!-- BUTTONS -->

                <div class="admin-modal-actions">

                    <button
                        type="button"
                        id="adminCancelBtn"
                        class="admin-modal-cancel"
                    >

                        Cancel

                    </button>


                    <button
                        type="button"
                        id="adminVerifyBtn"
                        class="admin-modal-verify"
                    >

                        🔓 Continue

                    </button>

                </div>

            </div>

        </div>

    `;


    document.body.appendChild(
        modal
    );


    addAdminModalStyles();


    const input =
        document.getElementById(
            "adminPinInput"
        );


    const verifyButton =
        document.getElementById(
            "adminVerifyBtn"
        );


    const cancelButton =
        document.getElementById(
            "adminCancelBtn"
        );


    const toggleButton =
        document.getElementById(
            "toggleAdminPin"
        );


    // ==================================================
    // FOCUS
    // ==================================================

    setTimeout(
        function() {

            input.focus();

        },
        100
    );


    // ==================================================
    // VERIFY
    // ==================================================

    verifyButton.addEventListener(
        "click",
        verifyAdminPin
    );


    // ==================================================
    // CANCEL
    // ==================================================

    cancelButton.addEventListener(
        "click",
        closeAdminPinDialog
    );


    // ==================================================
    // SHOW / HIDE PIN
    // ==================================================

    toggleButton.addEventListener(
        "click",
        function() {

            if (
                input.type ===
                "password"
            ) {

                input.type =
                    "text";

                toggleButton.textContent =
                    "🙈";

                toggleButton.setAttribute(
                    "aria-label",
                    "Hide PIN"
                );

            } else {

                input.type =
                    "password";

                toggleButton.textContent =
                    "👁️";

                toggleButton.setAttribute(
                    "aria-label",
                    "Show PIN"
                );

            }

            input.focus();

        }
    );


    // ==================================================
    // ENTER KEY
    // ==================================================

    input.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key ===
                "Enter"
            ) {

                event.preventDefault();

                verifyAdminPin();

            }


            if (
                event.key ===
                "Escape"
            ) {

                closeAdminPinDialog();

            }

        }
    );


    // ==================================================
    // ONLY NUMBERS
    // ==================================================

    input.addEventListener(
        "input",
        function() {

            this.value =
                this.value.replace(
                    /[^0-9]/g,
                    ""
                );


            clearAdminPinError();

        }
    );


    // ==================================================
    // CLICK OUTSIDE
    // ==================================================

    modal
        .querySelector(
            ".admin-modal-overlay"
        )
        .addEventListener(
            "click",
            function(event) {

                if (
                    event.target ===
                    this
                ) {

                    closeAdminPinDialog();

                }

            }
        );

}


// ======================================================
// VERIFY PIN
// ======================================================

function verifyAdminPin() {

    const input =
        document.getElementById(
            "adminPinInput"
        );


    const error =
        document.getElementById(
            "adminPinError"
        );


    const verifyButton =
        document.getElementById(
            "adminVerifyBtn"
        );


    if (!input) {

        return;

    }


    const pin =
        input.value.trim();


    // ==================================================
    // EMPTY
    // ==================================================

    if (!pin) {

        error.textContent =
            "Please enter your Admin PIN.";

        input.focus();

        return;

    }


    // ==================================================
    // LENGTH
    // ==================================================

    if (
        pin.length < 4 ||
        pin.length > 8
    ) {

        error.textContent =
            "PIN must be between 4 and 8 digits.";

        input.focus();

        return;

    }


    // ==================================================
    // CHECK PIN
    // ==================================================

    if (
        pin !==
        getAdminPin()
    ) {

        error.textContent =
            "Incorrect Admin PIN. Please try again.";

        input.value =
            "";

        input.focus();

        return;

    }


    // ==================================================
    // SUCCESS
    // ==================================================

    sessionStorage.setItem(
        "ganpati_admin_verified",
        "true"
    );


    verifyButton.disabled =
        true;


    verifyButton.textContent =
        "✓ Verified";


    setTimeout(
        function() {

            closeAdminPinDialog();


            if (
                adminTargetPage
            ) {

                window.location.href =
                    adminTargetPage;

            }

        },
        300
    );

}


// ======================================================
// CLOSE DIALOG
// ======================================================

function closeAdminPinDialog() {

    const modal =
        document.getElementById(
            "adminPinModal"
        );


    if (modal) {

        modal.remove();

    }


    adminTargetPage =
        "";

}


// ======================================================
// CLEAR ERROR
// ======================================================

function clearAdminPinError() {

    const error =
        document.getElementById(
            "adminPinError"
        );


    if (error) {

        error.textContent =
            "";

    }

}


// ======================================================
// PROTECTED PAGE CLICK
// ======================================================

function handleAdminPageClick(
    event,
    page
) {

    event.preventDefault();


    // Already verified
    if (
        isAdminVerified()
    ) {

        window.location.href =
            page;

        return false;

    }


    openAdminPinDialog(
        page
    );


    return false;

}


// ======================================================
// ADD MODAL CSS
// ======================================================

function addAdminModalStyles() {

    if (
        document.getElementById(
            "adminPinModalStyles"
        )
    ) {

        return;

    }


    const style =
        document.createElement(
            "style"
        );


    style.id =
        "adminPinModalStyles";


    style.textContent = `

        /* ==========================================
           OVERLAY
        ========================================== */

        .admin-modal-overlay {

            position: fixed;

            inset: 0;

            z-index: 99999;

            display: flex;

            align-items: center;

            justify-content: center;

            padding: 20px;

            background:
                rgba(0, 0, 0, 0.68);

            backdrop-filter:
                blur(5px);

            animation:
                adminFadeIn
                0.2s ease;

        }


        /* ==========================================
           MODAL
        ========================================== */

        .admin-modal {

            width: 100%;

            max-width: 400px;

            background: #fff;

            border-radius: 18px;

            padding: 30px 25px 25px;

            text-align: center;

            box-shadow:
                0 20px 60px
                rgba(0,0,0,0.25);

            animation:
                adminModalIn
                0.25s ease;

        }


        /* ==========================================
           ICON
        ========================================== */

        .admin-modal-icon {

            width: 64px;

            height: 64px;

            margin: 0 auto 15px;

            display: flex;

            align-items: center;

            justify-content: center;

            border-radius: 50%;

            background:
                #fff3d6;

            font-size: 30px;

        }


        /* ==========================================
           TITLE
        ========================================== */

        .admin-modal h2 {

            margin: 0;

            font-size: 24px;

            color: #333;

        }


        .admin-modal-subtitle {

            margin:
                7px 0 22px;

            color: #777;

            font-size: 14px;

        }


        /* ==========================================
           PIN INPUT
        ========================================== */

        .admin-pin-wrapper {

            position: relative;

            width: 100%;

            margin-bottom: 8px;

        }


        .admin-pin-input {

            width: 100%;

            height: 52px;

            padding:
                0 50px 0 16px;

            border:
                1px solid #ddd;

            border-radius: 10px;

            outline: none;

            font-size: 20px;

            letter-spacing: 5px;

            text-align: center;

            transition:
                border-color
                0.2s,
                box-shadow
                0.2s;

        }


        .admin-pin-input:focus {

            border-color:
                #d6a23a;

            box-shadow:
                0 0 0 3px
                rgba(214,162,58,0.15);

        }


        .admin-pin-toggle {

            position: absolute;

            right: 7px;

            top: 7px;

            width: 38px;

            height: 38px;

            border: none;

            background: transparent;

            cursor: pointer;

            border-radius: 7px;

            font-size: 18px;

        }


        .admin-pin-toggle:hover {

            background:
                #f5f5f5;

        }


        /* ==========================================
           ERROR
        ========================================== */

        .admin-pin-error {

            min-height: 20px;

            margin:
                4px 0 12px;

            color: #d32f2f;

            font-size: 13px;

        }


        /* ==========================================
           BUTTONS
        ========================================== */

        .admin-modal-actions {

            display: flex;

            gap: 10px;

            margin-top: 5px;

        }


        .admin-modal-actions button {

            flex: 1;

            height: 46px;

            border: none;

            border-radius: 9px;

            font-size: 14px;

            font-weight: 600;

            cursor: pointer;

            transition:
                transform
                0.15s,
                opacity
                0.15s;

        }


        .admin-modal-actions button:active {

            transform:
                scale(0.97);

        }


        .admin-modal-cancel {

            background:
                #f1f1f1;

            color: #444;

        }


        .admin-modal-cancel:hover {

            background:
                #e7e7e7;

        }


        .admin-modal-verify {

            background:
                #9b5e00;

            color: #fff;

        }


        .admin-modal-verify:hover {

            background:
                #814e00;

        }


        .admin-modal-verify:disabled {

            opacity: 0.7;

            cursor: default;

        }


        /* ==========================================
           ANIMATIONS
        ========================================== */

        @keyframes adminFadeIn {

            from {

                opacity: 0;

            }

            to {

                opacity: 1;

            }

        }


        @keyframes adminModalIn {

            from {

                opacity: 0;

                transform:
                    translateY(15px)
                    scale(0.97);

            }

            to {

                opacity: 1;

                transform:
                    translateY(0)
                    scale(1);

            }

        }


        /* ==========================================
           MOBILE
        ========================================== */

        @media (max-width: 480px) {

            .admin-modal {

                padding:
                    25px 18px 20px;

                border-radius: 15px;

            }


            .admin-modal h2 {

                font-size: 21px;

            }


            .admin-modal-icon {

                width: 58px;

                height: 58px;

                font-size: 27px;

            }

        }

    `;


    document.head.appendChild(
        style
    );

}


// ======================================================
// GLOBAL
// ======================================================

window.getAdminPin =
    getAdminPin;

window.adminLogin =
    openAdminPinDialog;

window.isAdminVerified =
    isAdminVerified;

window.handleAdminPageClick =
    handleAdminPageClick;

window.closeAdminPinDialog =
    closeAdminPinDialog;