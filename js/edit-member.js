// ======================================================
// EDIT MEMBER / VARGANI
// Ganpati Mandal Website
// Firebase Realtime Database
// ======================================================


// ======================================================
// GLOBAL
// ======================================================

let editMember = null;

let editMemberId =
    sessionStorage.getItem(
        "edit_member_id"
    );

let editMemberYear =
    sessionStorage.getItem(
        "edit_member_year"
    );


// ======================================================
// FIREBASE READY
// ======================================================

function waitForFirebase() {

    return new Promise(function(resolve, reject) {

        let attempts = 0;

        const maxAttempts = 150;


        function check() {

            if (
                window.firebaseDB &&
                window.firebaseRef &&
                window.firebaseGet &&
                window.firebaseUpdate
            ) {

                console.log(
                    "Firebase ready for edit."
                );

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
// CHECK MEMBER ID
// ======================================================

if (!editMemberId) {

    alert(
        "No member selected."
    );


    window.location.href =
        "members.html";

    throw new Error(
        "No member selected."
    );

}


// ======================================================
// LOAD MEMBER
// ======================================================

async function loadMember() {

    try {

        await waitForFirebase();


        const year =
            String(
                editMemberYear ||
                window.selectedYear
            );


        console.log(
            "Editing year:",
            year
        );


        console.log(
            "Editing member ID:",
            editMemberId
        );


        // ==================================================
        // MEMBER REFERENCE
        // ==================================================

        const memberRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                year +
                "/members/" +
                editMemberId
            );


        // ==================================================
        // GET MEMBER
        // ==================================================

        const snapshot =
            await window.firebaseGet(
                memberRef
            );


        if (!snapshot.exists()) {

            alert(
                "Member not found in " +
                year +
                "."
            );


            sessionStorage.removeItem(
                "edit_member_id"
            );


            sessionStorage.removeItem(
                "edit_member_year"
            );


            window.location.href =
                "members.html";


            return;
        }


        // ==================================================
        // GET DATA
        // ==================================================

        editMember =
            snapshot.val();


        console.log(
            "Member loaded:",
            editMember
        );


        // ==================================================
        // FILL FORM
        // ==================================================

        fillForm(
            editMember
        );

    }

    catch (error) {

        console.error(
            "Failed to load member:",
            error
        );


        alert(
            "Failed to load member.\n\n" +
            error.message
        );

    }

}


// ======================================================
// FILL FORM
// ======================================================

function fillForm(member) {

    document.getElementById(
        "name"
    ).value =
        member.name || "";


    document.getElementById(
        "flat"
    ).value =
        member.flat || "";


    document.getElementById(
        "mobile"
    ).value =
        member.mobile || "";


    document.getElementById(
        "amount"
    ).value =
        member.amount ?? "";


    document.getElementById(
        "status"
    ).value =
        member.status || "Pending";


    document.getElementById(
        "mode"
    ).value =
        member.mode || "UPI";


    document.getElementById(
        "date"
    ).value =
        member.date || "";


    document.getElementById(
        "txn"
    ).value =
        member.txn || "";


    console.log(
        "Edit form filled."
    );

}


// ======================================================
// UPDATE MEMBER
// ======================================================

async function updateMember(e) {

    e.preventDefault();


    try {

        await waitForFirebase();


        if (!editMember) {

            alert(
                "Member data is not loaded."
            );

            return;
        }


        // ==================================================
        // YEAR
        // ==================================================

        const year =
            String(
                editMemberYear ||
                window.selectedYear
            );


        // ==================================================
        // GET VALUES
        // ==================================================

        const name =
            document
                .getElementById("name")
                .value
                .trim();


        const flat =
            document
                .getElementById("flat")
                .value
                .trim();


        const mobile =
            document
                .getElementById("mobile")
                .value
                .trim();


        const amount =
            Number(
                document
                    .getElementById("amount")
                    .value || 0
            );


        const status =
            document
                .getElementById("status")
                .value;


        const mode =
            document
                .getElementById("mode")
                .value;


        const date =
            document
                .getElementById("date")
                .value;


        const txn =
            document
                .getElementById("txn")
                .value
                .trim();


        // ==================================================
        // VALIDATION
        // ==================================================

        if (!name) {

            alert(
                "Please enter member name."
            );

            return;
        }


        if (!flat) {

            alert(
                "Please enter flat / room."
            );

            return;
        }


        if (amount < 0) {

            alert(
                "Amount cannot be negative."
            );

            return;
        }


        // ==================================================
        // UPDATE DATA
        // ==================================================

        const updatedMember = {

            ...editMember,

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

            updatedAt:
                Date.now()

        };


        // ==================================================
        // FIREBASE REFERENCE
        // ==================================================

        const memberRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                year +
                "/members/" +
                editMemberId
            );


        // ==================================================
        // SAVE TO FIREBASE
        // ==================================================

        await window.firebaseUpdate(
            memberRef,
            updatedMember
        );


        console.log(
            "Member updated:",
            updatedMember
        );


        // ==================================================
        // CLEAR SESSION
        // ==================================================

        sessionStorage.removeItem(
            "edit_member_id"
        );


        sessionStorage.removeItem(
            "edit_member_year"
        );


        // ==================================================
        // SUCCESS
        // ==================================================

        alert(
            "Member updated successfully for " +
            year +
            "."
        );


        // ==================================================
        // BACK TO MEMBERS
        // ==================================================

        window.location.href =
            "members.html";

    }

    catch (error) {

        console.error(
            "Update member error:",
            error
        );


        alert(
            "Failed to update member.\n\n" +
            error.message
        );

    }

}


// ======================================================
// FORM SUBMIT
// ======================================================

const editForm =
    document.getElementById(
        "editMemberForm"
    );


if (editForm) {

    editForm.addEventListener(
        "submit",
        updateMember
    );

}


// ======================================================
// INITIAL LOAD
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log(
            "Edit member page loaded."
        );


        loadMember();

    }
);