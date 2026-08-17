const dateInput =
    document.getElementById("date");


// ======================================================
// DEFAULT DATE
// ======================================================

dateInput.value = today();


// ======================================================
// EXPENSE FORM
// ======================================================

document
    .getElementById("expenseForm")
    .addEventListener("submit", async function (e) {

        e.preventDefault();


        // ------------------------------------------
        // GET CURRENT YEAR DATABASE
        // ------------------------------------------

        const yearDB = getYearDB();


        // ------------------------------------------
        // GET FORM VALUES
        // ------------------------------------------

        const title =
            document
                .getElementById("title")
                .value
                .trim();


        const category =
            document
                .getElementById("category")
                .value;


        const amount =
            Number(
                document
                    .getElementById("amount")
                    .value || 0
            );


        const date =
            document
                .getElementById("date")
                .value;


        const vendor =
            document
                .getElementById("vendor")
                .value
                .trim();


        const mode =
            document
                .getElementById("mode")
                .value;


        const notes =
            document
                .getElementById("notes")
                .value
                .trim();


        // ------------------------------------------
        // BILL / PHOTO
        // ------------------------------------------

        const billFile =
            document
                .getElementById("bill")
                .files[0];


        const photo =
            await convertImage(billFile);


        // ------------------------------------------
        // CREATE EXPENSE
        // ------------------------------------------

        const expense = {

            id:
                Date.now().toString(),

            title,

            category,

            amount,

            date,

            vendor,

            mode,

            notes,

            photo

        };


        // ------------------------------------------
        // SAVE TO SELECTED YEAR
        // ------------------------------------------

        yearDB.expenses.push(
            expense
        );


        saveDB();


        // ------------------------------------------
        // SUCCESS
        // ------------------------------------------

        alert(
            `Expense saved successfully for ${selectedYear}.`
        );


        location.href =
            "expenses.html";

    });