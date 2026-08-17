const es = document.getElementById("search");
const cf = document.getElementById("categoryFilter");


// ======================================================
// CURRENT YEAR DATABASE
// ======================================================

const yearDB = getYearDB();


// ======================================================
// CATEGORY FILTER
// ======================================================

const categories = [
    ...new Set(
        yearDB.expenses
            .map(x => x.category)
            .filter(Boolean)
    )
];


categories.forEach(category => {

    const option =
        document.createElement("option");

    option.value = category;

    option.textContent = category;

    cf.appendChild(option);

});


// ======================================================
// RENDER EXPENSES
// ======================================================

function renderExpenses() {

    const query =
        es.value
            .trim()
            .toLowerCase();

    const category =
        cf.value;


    const expenses =
        getYearDB().expenses;


    // ------------------------------------------
    // FILTER
    // ------------------------------------------

    const filtered =
        expenses.filter(x => {

            const searchText = `
                ${x.title || ""}
                ${x.vendor || ""}
                ${x.category || ""}
            `.toLowerCase();


            return (
                (!category ||
                    x.category === category)
                &&
                searchText.includes(query)
            );

        });


    // ------------------------------------------
    // TOTAL
    // ------------------------------------------

    const total =
        expenses.reduce(
            (sum, x) =>
                sum + Number(x.amount || 0),
            0
        );


    // ------------------------------------------
    // CARDS
    // ------------------------------------------

    document.getElementById(
        "totalExpenses"
    ).textContent = money(total);


    document.getElementById(
        "expenseCount"
    ).textContent = expenses.length;


    // ------------------------------------------
    // TABLE
    // ------------------------------------------

    document.getElementById(
        "expenseTable"
    ).innerHTML =

        filtered.map((x, i) => `

            <tr>

                <td>
                    ${i + 1}
                </td>


                <td>
                    ${esc(x.date || "-")}
                </td>


                <td>
                    <b>
                        ${esc(x.title || "-")}
                    </b>
                </td>


                <td>
                    ${esc(x.category || "-")}
                </td>


                <td>
                    ${esc(x.vendor || "-")}
                </td>


                <td>
                    <b>
                        ${money(x.amount)}
                    </b>
                </td>


                <td>

                    ${
                        x.photo

                        ?

                        `
                        <button
                            class="btn secondary"
                            onclick='viewBill(${JSON.stringify(x)})'
                        >
                            📷
                        </button>
                        `

                        :

                        "-"
                    }

                </td>


                <td>

                    <button
                        class="btn danger"
                        onclick="removeExpense('${esc(x.id)}')"
                    >
                        Delete
                    </button>

                </td>

            </tr>

        `).join("")

        ||

        `
        <tr>

            <td
                colspan="8"
                class="empty"
            >
                No expenses found for ${esc(selectedYear)}.
            </td>

        </tr>
        `;

}


// ======================================================
// DELETE EXPENSE
// ======================================================

function removeExpense(id) {

    if (
        !confirm(
            `Delete this expense from ${selectedYear}?`
        )
    ) {
        return;
    }


    const yearDB =
        getYearDB();


    yearDB.expenses =
        yearDB.expenses.filter(
            x => String(x.id) !== String(id)
        );


    saveDB();


    location.reload();
}


// ======================================================
// SEARCH
// ======================================================

es.addEventListener(
    "input",
    renderExpenses
);


// ======================================================
// CATEGORY
// ======================================================

cf.addEventListener(
    "change",
    renderExpenses
);


// ======================================================
// INITIAL RENDER
// ======================================================

renderExpenses();