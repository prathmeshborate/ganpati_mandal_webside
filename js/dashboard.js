// ======================================================
// DASHBOARD
// Ganpati Mandal Website
// Firebase Realtime Database
// Dynamic Selected Year
// ======================================================


// ======================================================
// GLOBAL DATA
// ======================================================

let dashboardMembers = [];

let dashboardExpenses = [];


// ======================================================
// FIREBASE READY
// ======================================================

function waitForFirebase() {

    return new Promise(function(resolve, reject) {

        let attempts = 0;

        const maxAttempts = 100;

        function check() {

            if (
                window.firebaseDB &&
                window.firebaseRef &&
                window.firebaseGet
            ) {

                resolve();

                return;
            }


            attempts++;


            if (attempts >= maxAttempts) {

                reject(
                    new Error(
                        "Firebase failed to initialize."
                    )
                );

                return;
            }


            setTimeout(
                check,
                100
            );

        }


        check();

    });

}


// ======================================================
// GET CURRENT SELECTED YEAR
// ======================================================

function getDashboardYear() {

    return String(
        window.selectedYear ||
        localStorage.getItem(
            "ganpati_selected_year"
        ) ||
        new Date().getFullYear()
    );

}


// ======================================================
// LOAD MEMBERS
// ======================================================

async function loadDashboardMembers(year) {

    const membersRef =
        window.firebaseRef(
            window.firebaseDB,
            "years/" +
            year +
            "/members"
        );


    const snapshot =
        await window.firebaseGet(
            membersRef
        );


    dashboardMembers = [];


    if (!snapshot.exists()) {

        return;

    }


    const data =
        snapshot.val();


    Object.keys(data).forEach(
        function(key) {

            const member =
                data[key];


            if (!member) {
                return;
            }


            dashboardMembers.push({

                ...member,

                id:
                    member.id ||
                    key

            });

        }
    );

}


// ======================================================
// LOAD EXPENSES
// ======================================================

async function loadDashboardExpenses(year) {

    const expensesRef =
        window.firebaseRef(
            window.firebaseDB,
            "years/" +
            year +
            "/expenses"
        );


    const snapshot =
        await window.firebaseGet(
            expensesRef
        );


    dashboardExpenses = [];


    if (!snapshot.exists()) {

        return;

    }


    const data =
        snapshot.val();


    Object.keys(data).forEach(
        function(key) {

            const expense =
                data[key];


            if (!expense) {
                return;
            }


            dashboardExpenses.push({

                ...expense,

                id:
                    expense.id ||
                    key

            });

        }
    );

}


// ======================================================
// UPDATE DASHBOARD
// ======================================================

function updateDashboard() {

    const members =
        dashboardMembers || [];


    const expenses =
        dashboardExpenses || [];


    // ==================================================
    // COLLECTION
    // ==================================================

    const collection =
    members
        .filter(
            function(member) {

                return (
                    member.status === "Paid"
                );

            }
        )
        .reduce(
            function(sum, member) {

                const value =
                    String(
                        member.amount || ""
                    ).trim();

                // Only calculate numeric amounts
                if (
                    value !== "" &&
                    !isNaN(value)
                ) {

                    return (
                        sum +
                        Number(value)
                    );

                }

                // Text such as "10 Days Har"
                // is not included
                return sum;

            },
            0
        );


    // ==================================================
    // EXPENSE TOTAL
    // ==================================================

    const expenseTotal =
        expenses
            .reduce(
                function(sum, expense) {

                    return (
                        sum +
                        Number(
                            expense.amount || 0
                        )
                    );

                },
                0
            );


    // ==================================================
    // BALANCE
    // ==================================================

    const balance =
        collection -
        expenseTotal;


    // ==================================================
    // CURRENT YEAR
    // ==================================================

    const year =
        getDashboardYear();


    // ==================================================
    // UPDATE CARDS
    // ==================================================

    const collectionElement =
        document.getElementById(
            "collection"
        );


    const expenseElement =
        document.getElementById(
            "expenses"
        );


    const balanceElement =
        document.getElementById(
            "balance"
        );


    const membersElement =
        document.getElementById(
            "members"
        );


    if (collectionElement) {

        collectionElement.textContent =
            money(collection);

    }


    if (expenseElement) {

        expenseElement.textContent =
            money(expenseTotal);

    }


    if (balanceElement) {

        balanceElement.textContent =
            money(balance);

    }


    if (membersElement) {

        membersElement.textContent =
            members.length;

    }


    // ==================================================
    // DYNAMIC YEAR
    // ==================================================

    const heroYear =
        document.getElementById(
            "heroYear"
        );


    if (heroYear) {

        heroYear.textContent =
            year;

    }


    const heroTitle =
        document.getElementById(
            "heroTitle"
        );


    if (heroTitle) {

        heroTitle.innerHTML = `

            युवा परिवर्तन सार्वजनिक गणेशोत्सव मंडळ

            <span id="heroYear">
                ${esc(year)}
            </span>

        `;

    }


    // ==================================================
    // OPTIONAL RECENT ACTIVITIES
    // ==================================================

    const recent =
        document.getElementById(
            "recent"
        );


    if (!recent) {

        return;

    }


    const activities = [];


    // --------------------------------------------------
    // VARGANI
    // --------------------------------------------------

    members
        .filter(
            function(member) {

                return (
                    member.status === "Paid"
                );

            }
        )
        .forEach(
            function(member) {

                activities.push({

                    date:
                        member.date || "",

                    text:
                        "Vargani - " +
                        (
                            member.name ||
                            "Member"
                        ),

                    amount:
                        member.amount,

                    plus:
                        true

                });

            }
        );


    // --------------------------------------------------
    // EXPENSES
    // --------------------------------------------------

    expenses.forEach(
        function(expense) {

            activities.push({

                date:
                    expense.date || "",

                text:
                    "Expense - " +
                    (
                        expense.title ||
                        "Expense"
                    ),

                amount:
                    expense.amount,

                plus:
                    false

            });

        }
    );


    // --------------------------------------------------
    // SORT
    // --------------------------------------------------

    activities.sort(
        function(a, b) {

            return String(
                b.date || ""
            ).localeCompare(
                String(
                    a.date || ""
                )
            );

        }
    );


    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    recent.innerHTML =

        activities
            .slice(0, 8)
            .map(
                function(item) {

                    return `

                        <div class="stat">

                            <span>

                                ${esc(
                                    item.text
                                )}

                                <br>

                                <small>

                                    ${esc(
                                        item.date ||
                                        ""
                                    )}

                                </small>

                            </span>


                            <b>

                                ${
                                    item.plus
                                        ? "+"
                                        : "-"
                                }

                                ${money(
                                    item.amount
                                )}

                            </b>

                        </div>

                    `;

                }
            )
            .join("")

        ||

        `

            <div class="empty">

                No transactions yet.

            </div>

        `;

}


// ======================================================
// LOAD DASHBOARD
// ======================================================

async function loadDashboard() {

    try {

        await waitForFirebase();


        const year =
            getDashboardYear();


        console.log(
            "Dashboard loading year:",
            year
        );


        // ==================================================
        // LOAD BOTH
        // ==================================================

        await Promise.all([

            loadDashboardMembers(
                year
            ),

            loadDashboardExpenses(
                year
            )

        ]);


        console.log(
            "Dashboard members:",
            dashboardMembers
        );


        console.log(
            "Dashboard expenses:",
            dashboardExpenses
        );


        updateDashboard();

    }

    catch (error) {

        console.error(
            "Dashboard Firebase error:",
            error
        );


        const collection =
            document.getElementById(
                "collection"
            );


        const expenses =
            document.getElementById(
                "expenses"
            );


        const balance =
            document.getElementById(
                "balance"
            );


        const members =
            document.getElementById(
                "members"
            );


        if (collection) {
            collection.textContent = "₹0";
        }


        if (expenses) {
            expenses.textContent = "₹0";
        }


        if (balance) {
            balance.textContent = "₹0";
        }


        if (members) {
            members.textContent = "0";
        }


        console.error(
            "Dashboard could not load Firebase data."
        );

    }

}


// ======================================================
// START DASHBOARD
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadDashboard();

    }
);