// ======================================================
// ADD MEMBER / VARGANI
// Ganpati Mandal Website
// Firebase Database
// NO LOGIN / AUTHENTICATION
// ======================================================


// ======================================================
// PAGE LOAD
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "Add Vargani page loaded."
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

        const memberForm =
            document.getElementById(
                "memberForm"
            );


        if (!memberForm) {

            console.error(
                "memberForm not found."
            );

            return;

        }


        // ==================================================
        // SUBMIT
        // ==================================================

        memberForm.addEventListener(
            "submit",
            saveMember
        );

    }
);


// ======================================================
// SAVE MEMBER / VARGANI
// ======================================================

async function saveMember(e) {

    e.preventDefault();


    console.log(
        "Save Vargani clicked."
    );


    const saveButton =
        document.getElementById(
            "saveMemberBtn"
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
        // GET FORM VALUES
        // ==================================================

        const nameElement =
            document.getElementById(
                "name"
            );


        const flatElement =
            document.getElementById(
                "flat"
            );


        const mobileElement =
            document.getElementById(
                "mobile"
            );


        const amountElement =
            document.getElementById(
                "amount"
            );


        const statusElement =
            document.getElementById(
                "status"
            );


        const modeElement =
            document.getElementById(
                "mode"
            );


        const dateElement =
            document.getElementById(
                "date"
            );


        const txnElement =
            document.getElementById(
                "txn"
            );


        const pinElement =
            document.getElementById(
                "pin"
            );


        // ==================================================
        // NULL CHECK
        // ==================================================

        if (
            !nameElement ||
            !mobileElement ||
            !amountElement ||
            !statusElement ||
            !modeElement ||
            !dateElement ||
            !txnElement ||
            !pinElement
        ) {

            throw new Error(
                "Required form fields are missing."
            );

        }


        // ==================================================
        // VALUES
        // ==================================================

        const name =
            nameElement.value.trim();


        const flat =
            flatElement
                ? flatElement.value.trim()
                : "";


        const mobile =
            mobileElement.value.trim();


        const amount =
            Number(
                amountElement.value || 0
            );


        const status =
            statusElement.value;


        const mode =
            modeElement.value;


        const date =
            dateElement.value;


        const txn =
            txnElement.value.trim();


        const pin =
            pinElement.value.trim();


        // ==================================================
        // VALIDATION
        // ==================================================

        if (!name) {

            alert(
                "Please enter member name."
            );

            nameElement.focus();

            return;

        }


        if (!mobile) {

            alert(
                "Please enter mobile number."
            );

            mobileElement.focus();

            return;

        }


        if (
            !Number.isFinite(amount) ||
            amount < 0
        ) {

            alert(
                "Please enter valid amount."
            );

            amountElement.focus();

            return;

        }


        if (!date) {

            alert(
                "Please select payment date."
            );

            dateElement.focus();

            return;

        }


        if (!/^\d{4,8}$/.test(pin)) {

            alert(
                "PIN must be 4-8 digits."
            );

            pinElement.focus();

            return;

        }


        // ==================================================
        // DETERMINE YEAR
        // ==================================================

        const varganiYear =
            new Date(
                date + "T00:00:00"
            ).getFullYear();


        console.log(
            "Payment date:",
            date
        );


        console.log(
            "Database year:",
            varganiYear
        );


        // ==================================================
        // MEMBER OBJECT
        // ==================================================

        const member = {

            name:
                name,

            flat:
                flat,

            mobile:
                mobile,

            amount:
                amount,

            status:
                status,

            mode:
                mode,

            date:
                date,

            txn:
                txn,

            pin:
                pin,

            createdAt:
                Date.now()

        };


        console.log(
            "Vargani object:",
            member
        );


        // ==================================================
        // FIREBASE PATH
        // ==================================================

        const membersRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                varganiYear +
                "/members"
            );


        // ==================================================
        // CREATE NEW MEMBER
        // ==================================================

        const newMemberRef =
            window.firebasePush(
                membersRef
            );


        // ==================================================
        // ADD FIREBASE ID
        // ==================================================

        member.id =
            newMemberRef.key;


        // ==================================================
        // SAVE
        // ==================================================

        await window.firebaseSet(
            newMemberRef,
            member
        );


        console.log(
            "Vargani saved successfully."
        );


        // ==================================================
        // SUCCESS
        // ==================================================

        showToast(
            "Vargani saved successfully for " +
            varganiYear +
            "!"
        );


        // ==================================================
        // REDIRECT
        // ==================================================

        setTimeout(
            function () {

                window.location.href =
                    "members.html";

            },
            1000
        );

    }

    catch (error) {

        console.error(
            "VARGANI SAVE ERROR:",
            error
        );


        showToast(
            "Failed to save Vargani: " +
            error.message,
            true
        );

    }

    finally {

        if (saveButton) {

            saveButton.disabled =
                false;

            saveButton.textContent =
                "Save Member";

        }

    }

}


// ======================================================
// TOAST
// ======================================================

function showToast(
    message,
    error = false
) {

    let toast =
        document.getElementById(
            "appToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );


        toast.id =
            "appToast";


        toast.style.position =
            "fixed";

        toast.style.right =
            "20px";

        toast.style.bottom =
            "20px";

        toast.style.zIndex =
            "99999";

        toast.style.padding =
            "14px 20px";

        toast.style.borderRadius =
            "8px";

        toast.style.color =
            "#fff";

        toast.style.fontSize =
            "15px";

        toast.style.boxShadow =
            "0 4px 15px rgba(0,0,0,.2)";


        document.body.appendChild(
            toast
        );

    }


    toast.style.background =
        error
            ? "#b72d2d"
            : "#18764b";


    toast.textContent =
        message;


    toast.style.display =
        "block";


    setTimeout(
        function () {

            toast.style.display =
                "none";

        },
        3000
    );

}