// ======================================================
// EXPENSES
// Ganpati Mandal Website
// Firebase Realtime Database
// PUBLIC VIEW
// ADMIN ONLY: DELETE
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
// ADMIN CHECK
// ======================================================

function checkExpensesAdminAccess() {

    if (
        typeof window.isAdminVerified ===
        "function"
    ) {

        return window.isAdminVerified();

    }


    return (
        sessionStorage.getItem(
            "ganpati_admin_verified"
        ) === "true"
    );

}


// ======================================================
// ADMIN REQUIRED TOAST
// ======================================================

function showExpensesAdminRequiredToast() {

    if (
        typeof window.showToast ===
        "function"
    ) {

        window.showToast(
            "Admin access required."
        );

        return;

    }


    // ==================================================
    // FALLBACK TOAST
    // ==================================================

    let toast =
        document.getElementById(
            "expensesAdminToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


        toast.id =
            "expensesAdminToast";


        toast.textContent =
            "Admin access required.";


        toast.style.position =
            "fixed";


        toast.style.left =
            "50%";


        toast.style.bottom =
            "30px";


        toast.style.transform =
            "translateX(-50%)";


        toast.style.zIndex =
            "999999";


        toast.style.padding =
            "12px 20px";


        toast.style.borderRadius =
            "8px";


        toast.style.background =
            "#9b5e00";


        toast.style.color =
            "#fff";


        toast.style.fontSize =
            "14px";


        toast.style.fontWeight =
            "600";


        toast.style.boxShadow =
            "0 5px 20px rgba(0,0,0,0.25)";


        document.body.appendChild(
            toast
        );

    }


    toast.style.display =
        "block";


    clearTimeout(
        window.expensesToastTimer
    );


    window.expensesToastTimer =
        setTimeout(
            function () {

                toast.style.display =
                    "none";

            },
            2500
        );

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
                    ${esc(
                        window.selectedYear
                    )}.

                </td>

            </tr>

        `;

        return;

    }


    // ==================================================
    // ADMIN STATUS
    // ==================================================

    const isAdmin =
        checkExpensesAdminAccess();


    // ==================================================
    // TABLE
    // ==================================================

    table.innerHTML =

        filtered

            .map(
                function (x, i) {

                    // ==================================
                    // ADMIN ACTION
                    // ==================================

                    let actionHTML;


                    if (isAdmin) {

                        actionHTML = `

                            <button
                                type="button"
                                class="btn danger delete-expense-btn"
                                data-id="${esc(x.id)}"
                            >

                                🗑️ Delete

                            </button>

                        `;

                    }

                    else {

                        actionHTML = `

                            <button
                                type="button"
                                class="btn secondary"
                                onclick="requestExpenseAdminAccess()"
                            >

                                🔐 Admin

                            </button>

                        `;

                    }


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
                                    type="button"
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

                            ${actionHTML}

                        </td>

                    </tr>

                    `;

                }
            )

            .join("");

}


// ======================================================
// REQUEST ADMIN ACCESS
// ======================================================

function requestExpenseAdminAccess() {

    showExpensesAdminRequiredToast();

}


window.requestExpenseAdminAccess =
    requestExpenseAdminAccess;


// ======================================================
// LOAD EXPENSES
// ======================================================

async function loadExpenses() {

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
            window.selectedYear
        );


        const year =
            String(
                window.selectedYear
            );


        const path =
            `years/${year}/expenses`;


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
                                typeof item ===
                                "object"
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
                // SORT NEWEST FIRST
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


                hideExpensesLoader();

            }

        );

    }


    catch (error) {

        console.error(
            "Load expenses error:",
            error
        );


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
// ADMIN ONLY
// ======================================================

async function removeExpense(id) {

    // ==================================================
    // ADMIN CHECK
    // ==================================================

    if (
        !checkExpensesAdminAccess()
    ) {

        showExpensesAdminRequiredToast();

        return;

    }


    // ==================================================
    // FIND EXPENSE
    // ==================================================

    const expense =
        allExpenses.find(
            function (item) {

                return (
                    String(item.id) ===
                    String(id)
                );

            }
        );


    if (!expense) {

        alert(
            "Expense not found."
        );

        return;

    }


    // ==================================================
    // CONFIRM
    // ==================================================

    const expenseName =
        expense.title ||
        "this expense";


    const confirmed =
        confirm(
            "Delete " +
            expenseName +
            " from " +
            window.selectedYear +
            "?"
        );


    if (!confirmed) {

        return;

    }


    try {

        // ==================================================
        // SHOW LOADER
        // ==================================================

        showExpensesLoader();


        // ==================================================
        // WAIT FOR FIREBASE
        // ==================================================

        await waitForFirebase();


        const year =
            String(
                window.selectedYear
            );


        // ==================================================
        // EXPENSE REFERENCE
        // ==================================================

        const expenseRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                year +
                "/expenses/" +
                id
            );


        // ==================================================
        // CHECK EXPENSE EXISTS
        // ==================================================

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


        // ==================================================
        // DELETE FROM FIREBASE
        // ==================================================

        await window.firebaseRemove(
            expenseRef
        );


        console.log(
            "Expense deleted:",
            id
        );


        // ==================================================
        // REMOVE FROM LOCAL ARRAY
        // ==================================================

        allExpenses =
            allExpenses.filter(
                function (item) {

                    return (
                        String(item.id) !==
                        String(id)
                    );

                }
            );


        // ==================================================
        // UPDATE CATEGORY FILTER
        // ==================================================

        updateCategories();


        // ==================================================
        // RENDER
        // ==================================================

        renderExpenses();


        // ==================================================
        // HIDE LOADER
        // ==================================================

        hideExpensesLoader();


        // ==================================================
        // SUCCESS TOAST
        // ==================================================

        if (
            typeof window.showToast ===
            "function"
        ) {

            window.showToast(
                "Expense deleted successfully."
            );

        }

        else if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                "Expense deleted successfully."
            );

        }

        else {

            alert(
                "Expense deleted successfully."
            );

        }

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

        console.log(
            "Expenses page loaded."
        );


        showExpensesLoader();


        loadExpenses();

    }
);