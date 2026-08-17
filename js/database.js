const STORAGE_KEY = "ganpati_mandal_v3";


// ======================================================
// YEAR SETTINGS
// ======================================================

const CURRENT_YEAR = new Date().getFullYear();

const START_YEAR = 2011;

// Two years after current year
const END_YEAR = CURRENT_YEAR + 2;


// ======================================================
// DEFAULT DATABASE
// ======================================================

const DEFAULT_DB = {
    years: {}
};


// ======================================================
// LOAD DATABASE
// ======================================================

let database =
    JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "null"
    ) || structuredClone(DEFAULT_DB);


// ======================================================
// DATABASE MIGRATION
// ======================================================

function migrateDatabase() {

    // ==================================================
    // NEW YEAR-WISE DATABASE
    // ==================================================

    if (
        database &&
        database.years &&
        typeof database.years === "object"
    ) {

        // Make sure current year exists

        if (
            !database.years[
                String(CURRENT_YEAR)
            ]
        ) {

            database.years[
                String(CURRENT_YEAR)
            ] = {

                members: [],

                expenses: []

            };

            saveDB();
        }

        return;
    }


    // ==================================================
    // OLD DATABASE STRUCTURE
    // ==================================================

    /*
        Old structure:

        {
            members: [],
            expenses: []
        }

        New structure:

        {
            years: {
                "2026": {
                    members: [],
                    expenses: []
                }
            }
        }
    */

    if (
        database &&
        Array.isArray(database.members) &&
        Array.isArray(database.expenses)
    ) {

        database = {

            years: {

                [String(CURRENT_YEAR)]: {

                    members:
                        database.members,

                    expenses:
                        database.expenses

                }

            }

        };

        saveDB();

        console.log(
            `Old database migrated to ${CURRENT_YEAR}`
        );

        return;
    }


    // ==================================================
    // INVALID / EMPTY DATABASE
    // ==================================================

    database =
        structuredClone(DEFAULT_DB);


    database.years[
        String(CURRENT_YEAR)
    ] = {

        members: [],

        expenses: []

    };


    saveDB();
}


// Run migration
migrateDatabase();


// ======================================================
// SELECTED YEAR
// ======================================================

let selectedYear =
    localStorage.getItem(
        "ganpati_selected_year"
    ) ||
    String(CURRENT_YEAR);


// ======================================================
// VALIDATE SELECTED YEAR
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


// ======================================================
// DATABASE SAVE
// ======================================================

function saveDB() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(database)
    );
}


// ======================================================
// CREATE YEAR
// ======================================================

function createYear(year) {

    year = String(year);


    if (!database.years) {

        database.years = {};

    }


    if (!database.years[year]) {

        database.years[year] = {

            members: [],

            expenses: []

        };


        saveDB();
    }


    return database.years[year];
}


// ======================================================
// GET SELECTED YEAR DATABASE
// ======================================================

function getYearDB() {

    return createYear(
        selectedYear
    );
}


// ======================================================
// GET AVAILABLE YEARS
// ======================================================
//
// Always returns:
//
// Current year + 2
// Current year + 1
// Current year
// ...
// 2011
//
// Example:
//
// 2026:
//
// 2028
// 2027
// 2026
// ...
// 2011
//
// 2027:
//
// 2029
// 2028
// 2027
// ...
// 2011
//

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
// GET DATABASE YEARS
// ======================================================
//
// Returns only years which actually contain
// a database entry.
//
// This is mainly useful for delete operations.
//

function getDatabaseYears() {

    if (
        !database.years ||
        typeof database.years !== "object"
    ) {

        return [];
    }


    return Object.keys(
        database.years
    )
        .filter(year => {

            const numericYear =
                Number(year);

            return (
                Number.isInteger(numericYear)
            );

        })
        .sort(
            (a, b) =>
                Number(b) - Number(a)
        );
}


// ======================================================
// CHANGE YEAR
// ======================================================

function changeYear(year) {

    year = String(year);


    const numericYear =
        Number(year);


    // ------------------------------------------
    // VALIDATE YEAR
    // ------------------------------------------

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


    // ------------------------------------------
    // CREATE YEAR IF NOT EXISTS
    // ------------------------------------------

    createYear(year);


    // ------------------------------------------
    // SAVE SELECTED YEAR
    // ------------------------------------------

    selectedYear =
        year;


    localStorage.setItem(
        "ganpati_selected_year",
        selectedYear
    );


    // ------------------------------------------
    // RELOAD
    // ------------------------------------------

    location.reload();
}


// ======================================================
// COMMON HELPERS
// ======================================================

function money(v) {

    return (
        "₹" +
        Number(v || 0)
            .toLocaleString("en-IN")
    );
}


function today() {

    return new Date()
        .toISOString()
        .split("T")[0];
}


function esc(v) {

    return String(v ?? "")
        .replace(
            /[&<>"']/g,
            m => ({

                "&":
                    "&amp;",

                "<":
                    "&lt;",

                ">":
                    "&gt;",

                '"':
                    "&quot;",

                "'":
                    "&#039;"

            }[m])
        );
}


// ======================================================
// TOTALS
// ======================================================

function totals() {

    const yearDB =
        getYearDB();


    // ------------------------------------------
    // VARGANI COLLECTION
    // ------------------------------------------

    const collection =
        yearDB.members

            .filter(
                x =>
                    x.status === "Paid"
            )

            .reduce(
                (sum, x) =>
                    sum +
                    Number(
                        x.amount || 0
                    ),

                0
            );


    // ------------------------------------------
    // EXPENSES
    // ------------------------------------------

    const expenses =
        yearDB.expenses

            .reduce(
                (sum, x) =>
                    sum +
                    Number(
                        x.amount || 0
                    ),

                0
            );


    // ------------------------------------------
    // PAID MEMBERS
    // ------------------------------------------

    const paid =
        yearDB.members

            .filter(
                x =>
                    x.status === "Paid"
            )

            .length;


    // ------------------------------------------
    // TOTAL MEMBERS
    // ------------------------------------------

    const members =
        yearDB.members.length;


    // ------------------------------------------
    // RETURN
    // ------------------------------------------

    return {

        collection,

        expenses,

        balance:
            collection - expenses,

        paid,

        members

    };
}


// ======================================================
// IMAGE CONVERTER
// ======================================================

function convertImage(file) {

    return new Promise(
        resolve => {

            if (!file) {

                resolve("");

                return;
            }


            const reader =
                new FileReader();


            reader.onload = () => {

                resolve(
                    reader.result
                );

            };


            reader.readAsDataURL(
                file
            );

        }
    );
}


// ======================================================
// EXPORT CSV
// ======================================================

function exportCSV(type) {

    const yearDB =
        getYearDB();


    let data;


    if (type === "members") {

        data =
            yearDB.members;

    } else {

        data =
            yearDB.expenses;

    }


    // ------------------------------------------
    // CHECK DATA
    // ------------------------------------------

    if (!data.length) {

        alert(
            `No ${type} data available for ${selectedYear}.`
        );

        return;
    }


    // ------------------------------------------
    // GET COLUMNS
    // ------------------------------------------

    const keys =
        Object.keys(
            data[0]
        )
            .filter(
                key =>
                    ![
                        "pin",
                        "photo"
                    ].includes(key)
            );


    // ------------------------------------------
    // CSV HEADER
    // ------------------------------------------

    const rows = [

        keys.join(",")

    ];


    // ------------------------------------------
    // CSV DATA
    // ------------------------------------------

    data.forEach(
        item => {

            rows.push(

                keys
                    .map(
                        key => {

                            const value =
                                String(
                                    item[key] ?? ""
                                )
                                    .replaceAll(
                                        '"',
                                        '""'
                                    );


                            return `"${value}"`;

                        }
                    )
                    .join(",")

            );

        }
    );


    // ------------------------------------------
    // CREATE CSV FILE
    // ------------------------------------------

    const blob =
        new Blob(
            [
                rows.join("\n")
            ],
            {
                type:
                    "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const a =
        document.createElement(
            "a"
        );


    a.href =
        url;


    a.download =
        `${type}-${selectedYear}-${today()}.csv`;


    document.body.appendChild(
        a
    );


    a.click();


    document.body.removeChild(
        a
    );


    setTimeout(
        () =>
            URL.revokeObjectURL(
                url
            ),
        100
    );
}


// ======================================================
// DOWNLOAD FULL BACKUP
// ======================================================

function downloadBackup() {

    const backup = {

        app:
            "Ganpati Mandal Accounts",

        exportedAt:
            new Date().toISOString(),

        selectedYear:
            selectedYear,

        years:
            database.years

    };


    const blob =
        new Blob(
            [
                JSON.stringify(
                    backup,
                    null,
                    2
                )
            ],
            {
                type:
                    "application/json"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const a =
        document.createElement(
            "a"
        );


    a.href =
        url;


    a.download =
        `ganpati-backup-${today()}.json`;


    document.body.appendChild(
        a
    );


    a.click();


    document.body.removeChild(
        a
    );


    setTimeout(
        () =>
            URL.revokeObjectURL(
                url
            ),
        100
    );
}


// ======================================================
// RESTORE BACKUP
// ======================================================

function restoreBackup(e) {

    const file =
        e.target.files[0];


    if (!file) {

        return;
    }


    const reader =
        new FileReader();


    reader.onload = () => {

        try {

            const data =
                JSON.parse(
                    reader.result
                );


            // ==================================================
            // NEW YEAR-WISE BACKUP
            // ==================================================

            if (
                data &&
                data.years &&
                typeof data.years === "object"
            ) {

                database = {

                    years:
                        data.years

                };

            }


            // ==================================================
            // OLD BACKUP
            // ==================================================

            else if (
                data &&
                Array.isArray(
                    data.members
                ) &&
                Array.isArray(
                    data.expenses
                )
            ) {

                database = {

                    years: {

                        [String(
                            CURRENT_YEAR
                        )]: {

                            members:
                                data.members,

                            expenses:
                                data.expenses

                        }

                    }

                };

            }


            // ==================================================
            // INVALID BACKUP
            // ==================================================

            else {

                throw new Error(
                    "Invalid backup format"
                );
            }


            // ==================================================
            // MAKE SURE YEARS OBJECT EXISTS
            // ==================================================

            if (
                !database.years ||
                typeof database.years !== "object"
            ) {

                database.years = {};

            }


            // ==================================================
            // MAKE SURE CURRENT YEAR EXISTS
            // ==================================================

            createYear(
                String(CURRENT_YEAR)
            );


            // ==================================================
            // VALIDATE SELECTED YEAR
            // ==================================================

            const selectedNumericYear =
                Number(selectedYear);


            if (
                !Number.isInteger(
                    selectedNumericYear
                ) ||
                selectedNumericYear < START_YEAR ||
                selectedNumericYear > END_YEAR
            ) {

                selectedYear =
                    String(CURRENT_YEAR);

                localStorage.setItem(
                    "ganpati_selected_year",
                    selectedYear
                );

            }


            // If selected year does not exist,
            // create it

            createYear(
                selectedYear
            );


            // ==================================================
            // SAVE
            // ==================================================

            saveDB();


            alert(
                "Backup restored successfully."
            );


            location.reload();

        }

        catch (error) {

            console.error(
                "Backup restore error:",
                error
            );


            alert(
                "Invalid backup file."
            );
        }

    };


    reader.readAsText(
        file
    );
}


// ======================================================
// DELETE ALL DATA
// ======================================================

function deleteAllData() {

    if (
        !confirm(
            "⚠️ Delete ALL mandal data from ALL years?"
        )
    ) {

        return;
    }


    database =
        structuredClone(
            DEFAULT_DB
        );


    // Recreate current year

    database.years[
        String(CURRENT_YEAR)
    ] = {

        members: [],

        expenses: []

    };


    // Reset selected year

    selectedYear =
        String(CURRENT_YEAR);


    localStorage.setItem(
        "ganpati_selected_year",
        selectedYear
    );


    saveDB();


    alert(
        "All mandal data has been deleted."
    );


    location.reload();
}


// ======================================================
// DELETE SELECTED YEAR
// ======================================================

function deleteCurrentYear() {

    const deletedYear =
        selectedYear;


    // ------------------------------------------
    // CONFIRM
    // ------------------------------------------

    if (
        !confirm(
            `⚠️ Delete ALL data for ${deletedYear}?`
        )
    ) {

        return;
    }


    // ------------------------------------------
    // DELETE YEAR
    // ------------------------------------------

    delete database.years[
        deletedYear
    ];


    // ------------------------------------------
    // GET EXISTING DATABASE YEARS
    // ------------------------------------------

    let existingYears =
        getDatabaseYears();


    // ------------------------------------------
    // IF NO DATABASE YEARS REMAIN
    // ------------------------------------------

    if (
        existingYears.length === 0
    ) {

        database.years[
            String(CURRENT_YEAR)
        ] = {

            members: [],

            expenses: []

        };


        existingYears = [

            String(CURRENT_YEAR)

        ];
    }


    // ------------------------------------------
    // SELECT LATEST DATABASE YEAR
    // ------------------------------------------

    selectedYear =
        existingYears[0];


    localStorage.setItem(
        "ganpati_selected_year",
        selectedYear
    );


    // ------------------------------------------
    // SAVE
    // ------------------------------------------

    saveDB();


    // ------------------------------------------
    // MESSAGE
    // ------------------------------------------

    alert(
        `All data for ${deletedYear} has been deleted.`
    );


    location.reload();
}


// ======================================================
// ADMIN LOGIN / ACCESS CONTROL
// ======================================================

const ADMIN_SESSION_KEY =
    "ganpati_admin_session";


const ADMIN_PIN =
    "1437";


// ======================================================
// CHECK ADMIN LOGIN
// ======================================================

function isAdminLoggedIn() {

    return (
        sessionStorage.getItem(
            ADMIN_SESSION_KEY
        ) === "true"
    );
}


// ======================================================
// ADMIN LOGIN
// ======================================================

function adminLogin(pin) {

    if (
        String(pin) ===
        String(ADMIN_PIN)
    ) {

        sessionStorage.setItem(
            ADMIN_SESSION_KEY,
            "true"
        );


        return true;
    }


    return false;
}


// ======================================================
// ADMIN LOGOUT
// ======================================================

function adminLogout() {

    sessionStorage.removeItem(
        ADMIN_SESSION_KEY
    );
}


// ======================================================
// REQUIRE ADMIN
// ======================================================

function requireAdmin() {

    if (
        isAdminLoggedIn()
    ) {

        return true;
    }


    const currentPage =
        window.location.pathname
            .split("/")
            .pop();


    sessionStorage.setItem(
        "admin_redirect",
        currentPage ||
        "index.html"
    );


    window.location.href =
        "login.html";


    return false;
}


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


    // ------------------------------------------
    // MAKE SURE SELECTED YEAR EXISTS
    // ------------------------------------------

    createYear(
        selectedYear
    );


    // ------------------------------------------
    // GET DROPDOWN YEARS
    // ------------------------------------------

    const years =
        getAvailableYears();


    // ------------------------------------------
    // HEADER HTML
    // ------------------------------------------

    header.innerHTML = `

        <div class="header-inner">


            <!-- ==================================
                 BRAND
            =================================== -->

            <div class="brand">

                <div class="brand-icon">
                    🙏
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


            <!-- ==================================
                 NAVIGATION
            =================================== -->

            <nav class="topnav">

                <a href="index.html">
                    Dashboard
                </a>


                <a href="members.html">
                    Members
                </a>


                <a href="add-member.html">
                    Add Vargani
                </a>


                <a href="expenses.html">
                    Expenses
                </a>


                <a href="add-expense.html">
                    Add Expense
                </a>


            </nav>


            <!-- ==================================
                 YEAR SELECTOR
            =================================== -->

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

                    ${years.map(year => `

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

                    `).join("")}

                </select>

            </div>


        </div>

    `;
}


// ======================================================
// START
// ======================================================

renderHeader();