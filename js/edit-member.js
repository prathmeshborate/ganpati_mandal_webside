// ======================================================
// ADMIN PROTECTION
// ======================================================

if (!isAdminLoggedIn()) {

    window.location.href = "login.html";

    throw new Error(
        "Admin access required"
    );
}


// ======================================================
// GET EDIT DATA
// ======================================================

const editMemberId =
    sessionStorage.getItem("edit_member_id");

const editMemberYear =
    sessionStorage.getItem("edit_member_year");


if (!editMemberId) {

    alert("No member selected.");

    window.location.href =
        "members.html";

    throw new Error(
        "No member selected"
    );
}


// ======================================================
// GET YEAR DATABASE
// ======================================================

const yearToEdit =
    editMemberYear || selectedYear;


// Make sure year exists
createYear(yearToEdit);


// IMPORTANT:
// Temporarily use the selected year
// if the user came from that year.

selectedYear = yearToEdit;

localStorage.setItem(
    "ganpati_selected_year",
    selectedYear
);


// Get that year's database
const yearDB =
    getYearDB();


// ======================================================
// FIND MEMBER
// ======================================================

const member =
    yearDB.members.find(
        x =>
            String(x.id) ===
            String(editMemberId)
    );


if (!member) {

    alert(
        `Member not found in ${yearToEdit}.`
    );

    sessionStorage.removeItem(
        "edit_member_id"
    );

    sessionStorage.removeItem(
        "edit_member_year"
    );

    window.location.href =
        "members.html";

    throw new Error(
        "Member not found"
    );
}


// ======================================================
// DEBUG
// ======================================================

console.log(
    "Editing year:",
    yearToEdit
);

console.log(
    "Editing member:",
    member
);


// ======================================================
// FILL FORM
// ======================================================

document.getElementById("name").value =
    member.name || "";


document.getElementById("flat").value =
    member.flat || "";


document.getElementById("mobile").value =
    member.mobile || "";


document.getElementById("amount").value =
    member.amount ?? "";


document.getElementById("status").value =
    member.status || "Pending";


document.getElementById("mode").value =
    member.mode || "UPI";


document.getElementById("date").value =
    member.date || today();


document.getElementById("txn").value =
    member.txn || "";


// ======================================================
// UPDATE MEMBER
// ======================================================

document
    .getElementById("editMemberForm")
    .addEventListener(
        "submit",
        function (e) {

            e.preventDefault();


            // Check admin again
            if (!isAdminLoggedIn()) {

                alert(
                    "Admin login required."
                );

                window.location.href =
                    "login.html";

                return;
            }


            // ==========================================
            // UPDATE VALUES
            // ==========================================

            member.name =
                document
                    .getElementById("name")
                    .value
                    .trim();


            member.flat =
                document
                    .getElementById("flat")
                    .value
                    .trim();


            member.mobile =
                document
                    .getElementById("mobile")
                    .value
                    .trim();


            member.amount =
                Number(
                    document
                        .getElementById("amount")
                        .value || 0
                );


            member.status =
                document
                    .getElementById("status")
                    .value;


            member.mode =
                document
                    .getElementById("mode")
                    .value;


            member.date =
                document
                    .getElementById("date")
                    .value;


            member.txn =
                document
                    .getElementById("txn")
                    .value
                    .trim();


            // ==========================================
            // SAVE
            // ==========================================

            saveDB();


            // ==========================================
            // CLEAR EDIT SESSION
            // ==========================================

            sessionStorage.removeItem(
                "edit_member_id"
            );

            sessionStorage.removeItem(
                "edit_member_year"
            );


            alert(
                `Member updated successfully for ${yearToEdit}.`
            );


            window.location.href =
                "members.html";
        }
    );