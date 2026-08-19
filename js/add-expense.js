// ======================================================
// ADD EXPENSE
// Ganpati Mandal Website
// Firebase Database + Storage
// NO LOGIN / AUTHENTICATION
// ======================================================


// ======================================================
// PAGE LOAD
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "Add Expense page loaded."
        );


        // ==================================================
        // DATE
        // ==================================================

        const dateInput =
            document.getElementById(
                "date"
            );


        if (dateInput) {

            dateInput.value =
                today();

        }


        // ==================================================
        // FORM
        // ==================================================

        const expenseForm =
            document.getElementById(
                "expenseForm"
            );


        if (!expenseForm) {

            console.error(
                "expenseForm not found."
            );

            return;

        }


        expenseForm.addEventListener(
            "submit",
            saveExpense
        );

    }
);


// ======================================================
// SAVE EXPENSE
// ======================================================

async function saveExpense(e) {

    e.preventDefault();


    console.log(
        "Save Expense clicked."
    );


    const saveButton =
        document.getElementById(
            "saveExpenseBtn"
        );


    try {

        // ==================================================
        // BUTTON
        // ==================================================

        if (saveButton) {

            saveButton.disabled =
                true;

            saveButton.textContent =
                "Saving...";

        }


        // ==================================================
        // GET FORM ELEMENTS
        // ==================================================

        const titleElement =
            document.getElementById(
                "title"
            );


        const categoryElement =
            document.getElementById(
                "category"
            );


        const amountElement =
            document.getElementById(
                "amount"
            );


        const dateElement =
            document.getElementById(
                "date"
            );


        const vendorElement =
            document.getElementById(
                "vendor"
            );


        const modeElement =
            document.getElementById(
                "mode"
            );


        const notesElement =
            document.getElementById(
                "notes"
            );


        const billElement =
            document.getElementById(
                "bill"
            );


        // ==================================================
        // NULL CHECK
        // ==================================================

        if (
            !titleElement ||
            !amountElement ||
            !dateElement
        ) {

            throw new Error(
                "Required form fields are missing."
            );

        }


        // ==================================================
        // VALUES
        // ==================================================

        const title =
            titleElement.value.trim();


        const category =
            categoryElement
                ? categoryElement.value
                : "";


        const amount =
            Number(
                amountElement.value
            );


        const date =
            dateElement.value;


        const vendor =
            vendorElement
                ? vendorElement.value.trim()
                : "";


        const mode =
            modeElement
                ? modeElement.value
                : "";


        const notes =
            notesElement
                ? notesElement.value.trim()
                : "";


        // ==================================================
        // VALIDATION
        // ==================================================

        if (!title) {

            alert(
                "Please enter expense name."
            );

            titleElement.focus();

            return;

        }


        if (
            !Number.isFinite(amount) ||
            amount <= 0
        ) {

            alert(
                "Please enter a valid amount."
            );

            amountElement.focus();

            return;

        }


        if (!date) {

            alert(
                "Please select date."
            );

            dateElement.focus();

            return;

        }


        // ==================================================
        // BILL / PHOTO
        // OPTIONAL
        // ==================================================

        let photo = "";


        const billFile =
            billElement &&
            billElement.files &&
            billElement.files.length > 0
                ? billElement.files[0]
                : null;


        // ==================================================
        // UPLOAD BILL IF SELECTED
        // ==================================================

        if (billFile) {

            console.log(
                "Uploading bill..."
            );


            const safeFileName =
                billFile.name
                    .replace(
                        /[^a-zA-Z0-9._-]/g,
                        "_"
                    );


            const fileName =
                Date.now() +
                "_" +
                safeFileName;


            const fileRef =
                window.firebaseStorageRef(
                    window.firebaseStorage,
                    "expenses/" +
                    selectedYear +
                    "/" +
                    fileName
                );


            const uploadResult =
                await window.firebaseUploadBytes(
                    fileRef,
                    billFile
                );


            photo =
                await window.firebaseGetDownloadURL(
                    uploadResult.ref
                );


            console.log(
                "Bill uploaded."
            );

        }


        // ==================================================
        // DETERMINE YEAR
        // ==================================================

        const expenseYear =
            new Date(
                date + "T00:00:00"
            ).getFullYear();


        // ==================================================
        // EXPENSE OBJECT
        // ==================================================

        const expense = {

            title:
                title,

            category:
                category,

            amount:
                amount,

            date:
                date,

            vendor:
                vendor,

            mode:
                mode,

            notes:
                notes,

            photo:
                photo,

            createdAt:
                Date.now()

        };


        console.log(
            "Expense object:",
            expense
        );


        // ==================================================
        // FIREBASE PATH
        // ==================================================

        const expensesRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                expenseYear +
                "/expenses"
            );


        // ==================================================
        // CREATE EXPENSE
        // ==================================================

        const newExpenseRef =
            window.firebasePush(
                expensesRef
            );


        expense.id =
            newExpenseRef.key;


        // ==================================================
        // SAVE
        // ==================================================

        await window.firebaseSet(
            newExpenseRef,
            expense
        );


        console.log(
            "Expense saved successfully."
        );


        // ==================================================
        // SUCCESS
        // ==================================================

        alert(
            "Expense saved successfully for " +
            expenseYear +
            "."
        );


        window.location.href =
            "expenses.html";

    }

    catch (error) {

        console.error(
            "EXPENSE SAVE ERROR:",
            error
        );


        alert(
            "Failed to save expense.\n\n" +
            error.message
        );

    }

    finally {

        if (saveButton) {

            saveButton.disabled =
                false;

            saveButton.textContent =
                "Save Expense";

        }

    }

}