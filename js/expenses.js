// ======================================================
// EXPENSES
// Ganpati Mandal Website
// Firebase Realtime Database
// NO LOGIN / NO AUTHENTICATION
// ======================================================


// ======================================================
// ELEMENTS
// ======================================================

const es =
    document.getElementById("search");


const cf =
    document.getElementById("categoryFilter");


let allExpenses = [];


// ======================================================
// LOADER
// ======================================================

function showExpensesLoader() {

    const loader =
        document.getElementById(
            "expensesLoader"
        );


    if (loader) {

        loader.classList.remove(
            "hidden"
        );

    }

}


function hideExpensesLoader() {

    const loader =
        document.getElementById(
            "expensesLoader"
        );


    if (loader) {

        loader.classList.add(
            "hidden"
        );

    }

}


// ======================================================
// FIREBASE READY
// ======================================================

async function waitForFirebase() {

    if (window.firebaseInitialization) {

        await window.firebaseInitialization;

    }


    let attempts = 0;


    while (
        !window.firebaseDB &&
        attempts < 100
    ) {

        await new Promise(
            function (resolve) {

                setTimeout(
                    resolve,
                    100
                );

            }
        );


        attempts++;

    }


    if (!window.firebaseDB) {

        throw new Error(
            "Firebase Database is not initialized."
        );

    }


    return true;

}


// ======================================================
// CATEGORY FILTER
// ======================================================

function updateCategories() {

    if (!cf) {

        return;

    }


    const current =
        cf.value;


    const categories = [

        ...new Set(

            allExpenses

                .map(
                    function (x) {

                        return x.category;

                    }
                )

                .filter(Boolean)

        )

    ];


    cf.innerHTML = `

        <option value="">
            All Categories
        </option>

    `;


    categories.forEach(
        function (category) {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                category;


            option.textContent =
                category;


            cf.appendChild(
                option
            );

        }
    );


    if (
        categories.includes(
            current
        )
    ) {

        cf.value =
            current;

    }

}


// ======================================================
// RENDER EXPENSES
// ======================================================

function renderExpenses() {

    const table =
        document.getElementById(
            "expenseTable"
        );


    if (!table) {

        console.error(
            "expenseTable not found."
        );

        return;

    }


    const query =
        es
            ? es.value
                .trim()
                .toLowerCase()
            : "";


    const category =
        cf
            ? cf.value
            : "";


    // ==================================================
    // FILTER
    // ==================================================

    const filtered =
        allExpenses.filter(
            function (x) {

                const searchText = `

                    ${x.title || ""}

                    ${x.vendor || ""}

                    ${x.category || ""}

                    ${x.mode || ""}

                    ${x.notes || ""}

                    ${x.date || ""}

                `.toLowerCase();


                const categoryMatch =
                    !category ||
                    x.category === category;


                const searchMatch =
                    searchText.includes(
                        query
                    );


                return (
                    categoryMatch &&
                    searchMatch
                );

            }
        );


    // ==================================================
    // TOTAL EXPENSE
    // ==================================================

    const total =
        allExpenses.reduce(
            function (sum, x) {

                return (
                    sum +
                    Number(
                        x.amount || 0
                    )
                );

            },
            0
        );


    const totalElement =
        document.getElementById(
            "totalExpenses"
        );


    const countElement =
        document.getElementById(
            "expenseCount"
        );


    if (totalElement) {

        totalElement.textContent =
            money(total);

    }


    if (countElement) {

        countElement.textContent =
            allExpenses.length;

    }


    // ==================================================
    // NO DATA
    // ==================================================

    if (!filtered.length) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="8"
                    class="empty"
                >

                    No expenses found for
                    ${esc(selectedYear)}.

                </td>

            </tr>

        `;

        return;

    }


    // ==================================================
    // TABLE
    // ==================================================

    table.innerHTML =

        filtered

            .map(
                function (x, i) {

                    return `

                    <tr>

                        <td>
                            ${i + 1}
                        </td>


                        <td>
                            ${esc(
                                x.date || "-"
                            )}
                        </td>


                        <td>

                            <b>
                                ${esc(
                                    x.title || "-"
                                )}
                            </b>

                        </td>


                        <td>
                            ${esc(
                                x.category || "-"
                            )}
                        </td>


                        <td>
                            ${esc(
                                x.vendor || "-"
                            )}
                        </td>


                        <td>

                            <b>
                                ${money(
                                    x.amount
                                )}
                            </b>

                        </td>


                        <td>

                            ${
                                x.photo

                                ?

                                `

                                <button
                                    class="btn secondary"
                                    onclick='viewBill(${JSON.stringify(x).replace(/'/g, "&#039;")})'
                                >
                                    📷 View
                                </button>

                                `

                                :

                                "-"

                            }

                        </td>


                        <td>

                            <button
                                class="btn danger delete-expense-btn"
                                data-id="${esc(x.id)}"
                            >

                                Delete

                            </button>

                        </td>

                    </tr>

                    `;

                }
            )

            .join("");

}


// ======================================================
// LOAD EXPENSES
// ======================================================

async function loadExpenses() {

    // ==================================================
    // SHOW LOADER
    // ==================================================

    showExpensesLoader();


    try {

        await waitForFirebase();


        console.log(
            "================================"
        );


        console.log(
            "Loading expenses"
        );


        console.log(
            "Year:",
            selectedYear
        );


        const path =
            `years/${selectedYear}/expenses`;


        console.log(
            "Firebase path:",
            path
        );


        const expensesRef =
            window.firebaseRef(
                window.firebaseDB,
                path
            );


        window.firebaseOnValue(

            expensesRef,

            function (snapshot) {

                console.log(
                    "Firebase snapshot received."
                );


                const expenses = [];


                // ======================================
                // NO DATA
                // ======================================

                if (
                    !snapshot.exists()
                ) {

                    console.log(
                        "No expenses found."
                    );


                    allExpenses = [];


                    updateCategories();

                    renderExpenses();


                    // Hide loader
                    hideExpensesLoader();


                    return;

                }


                // ======================================
                // DATA
                // ======================================

                const data =
                    snapshot.val();


                console.log(
                    "Raw Firebase data:",
                    data
                );


                Object.keys(data)
                    .forEach(
                        function (id) {

                            const item =
                                data[id];


                            if (
                                item &&
                                typeof item === "object"
                            ) {

                                expenses.push({

                                    id:
                                        id,

                                    ...item

                                });

                            }

                        }
                    );


                // ======================================
                // SORT
                // ======================================

                expenses.sort(
                    function (a, b) {

                        return (

                            Number(
                                b.createdAt || 0
                            )

                            -

                            Number(
                                a.createdAt || 0
                            )

                        );

                    }
                );


                allExpenses =
                    expenses;


                console.log(
                    "Expenses loaded:",
                    allExpenses
                );


                console.log(
                    "Expense count:",
                    allExpenses.length
                );


                // ======================================
                // UPDATE UI
                // ======================================

                updateCategories();

                renderExpenses();


                // ======================================
                // HIDE LOADER
                // ======================================

                hideExpensesLoader();

            },


            function (error) {

                console.error(
                    "================================"
                );


                console.error(
                    "FIREBASE EXPENSE ERROR"
                );


                console.error(
                    error
                );


                console.error(
                    "================================"
                );


                allExpenses = [];


                const table =
                    document.getElementById(
                        "expenseTable"
                    );


                if (table) {

                    table.innerHTML = `

                        <tr>

                            <td
                                colspan="8"
                                class="empty"
                            >

                                <b>
                                    Failed to load expenses.
                                </b>

                                <br><br>

                                ${esc(
                                    error.message
                                )}

                            </td>

                        </tr>

                    `;

                }


                // Hide loader on Firebase error
                hideExpensesLoader();

            }

        );

    }


    catch (error) {

        console.error(
            "Load expenses error:",
            error
        );


        // Hide loader on initialization error
        hideExpensesLoader();


        const table =
            document.getElementById(
                "expenseTable"
            );


        if (table) {

            table.innerHTML = `

                <tr>

                    <td
                        colspan="8"
                        class="empty"
                    >

                        <b>
                            Failed to load expenses.
                        </b>

                        <br><br>

                        ${esc(
                            error.message
                        )}

                    </td>

                </tr>

            `;

        }

    }

}


// ======================================================
// DELETE EXPENSE
// NO LOGIN REQUIRED
// ======================================================

async function removeExpense(id) {

    if (!id) {

        alert(
            "Invalid expense ID."
        );

        return;

    }


    const confirmed =
        confirm(
            `Delete this expense from ${selectedYear}?`
        );


    if (!confirmed) {

        return;

    }


    try {

        // Show loader while deleting
        showExpensesLoader();


        await waitForFirebase();


        const expenseRef =
            window.firebaseRef(
                window.firebaseDB,
                `years/${selectedYear}/expenses/${id}`
            );


        // ==========================================
        // CHECK EXPENSE
        // ==========================================

        const snapshot =
            await window.firebaseGet(
                expenseRef
            );


        if (
            !snapshot.exists()
        ) {

            hideExpensesLoader();


            alert(
                "Expense not found."
            );


            return;

        }


        // ==========================================
        // DELETE DATABASE RECORD
        // ==========================================

        await window.firebaseRemove(
            expenseRef
        );


        hideExpensesLoader();


        alert(
            "Expense deleted successfully."
        );

    }


    catch (error) {

        console.error(
            "Delete expense error:",
            error
        );


        hideExpensesLoader();


        alert(
            "Failed to delete expense.\n\n" +
            error.message
        );

    }

}


window.removeExpense =
    removeExpense;


// ======================================================
// DELETE BUTTON EVENTS
// ======================================================

document.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                ".delete-expense-btn"
            );


        if (!button) {

            return;

        }


        const id =
            button.dataset.id;


        if (!id) {

            alert(
                "Invalid expense ID."
            );

            return;

        }


        removeExpense(
            id
        );

    }
);


// ======================================================
// SEARCH
// ======================================================

if (es) {

    es.addEventListener(
        "input",
        renderExpenses
    );

}


// ======================================================
// CATEGORY FILTER
// ======================================================

if (cf) {

    cf.addEventListener(
        "change",
        renderExpenses
    );

}


// ======================================================
// START
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        showExpensesLoader();

        loadExpenses();

    }
);