const searchInput = document.getElementById("search");
const statusFilter = document.getElementById("statusFilter");


// ======================================================
// RENDER MEMBERS
// ======================================================

function renderMembers() {

    const yearDB = getYearDB();
    const members = yearDB.members;

    const query =
        searchInput.value
            .trim()
            .toLowerCase();

    const status =
        statusFilter.value;


    // ==================================================
    // FILTER
    // ==================================================

    const filtered = members.filter(member => {

        const searchText = `
            ${member.name || ""}
            ${member.flat || ""}
            ${member.mobile || ""}
        `.toLowerCase();

        return (
            (!status || member.status === status) &&
            searchText.includes(query)
        );

    });


    // ==================================================
    // TOTALS
    // ==================================================

    const paidMembers =
        members.filter(
            x => x.status === "Paid"
        );

    const pendingMembers =
        members.filter(
            x => x.status === "Pending"
        );

    const collection =
        paidMembers.reduce(
            (sum, x) =>
                sum + Number(x.amount || 0),
            0
        );


    // ==================================================
    // UPDATE CARDS
    // ==================================================

    document.getElementById(
        "totalMembers"
    ).textContent = members.length;

    document.getElementById(
        "paidMembers"
    ).textContent = paidMembers.length;

    document.getElementById(
        "pendingMembers"
    ).textContent = pendingMembers.length;

    document.getElementById(
        "memberCollection"
    ).textContent = money(collection);


    // ==================================================
    // TABLE
    // ==================================================

    document.getElementById(
        "memberTable"
    ).innerHTML =

        filtered.map((member, index) => `

            <tr>

                <td>
                    ${index + 1}
                </td>

                <td>
                    <b>
                        ${esc(member.name || "-")}
                    </b>
                </td>

                <td>
                    ${esc(member.flat || "-")}
                </td>

                <td>
                    ${esc(member.mobile || "-")}
                </td>

                <td>
                    <b>
                        ${money(member.amount)}
                    </b>
                </td>

                <td>

                    <span class="status ${String(
                        member.status || ""
                    ).toLowerCase()}">

                        ${esc(member.status || "-")}

                    </span>

                </td>

                <td>
                    ${esc(member.date || "-")}
                </td>


                <!-- RECEIPT -->

                <td>

                    ${
                        member.status === "Paid"

                        ?

                        `
                        <button
                            class="btn secondary"
                            onclick='receipt(${JSON.stringify(member)})'
                        >
                            🧾
                        </button>
                        `

                        :

                        "-"
                    }

                </td>


                <!-- ACTIONS -->

                <td>

                    <div class="action-buttons">

                        <button
                            class="btn secondary"
                            onclick="editMember('${esc(member.id)}')"
                            title="Edit Member"
                        >
                            ✏️ Edit
                        </button>


                        <button
                            class="btn danger"
                            onclick="removeMember('${esc(member.id)}')"
                            title="Delete Member"
                        >
                            🗑️ Delete
                        </button>

                    </div>

                </td>

            </tr>

        `).join("")

        ||

        `
        <tr>

            <td
                colspan="9"
                class="empty"
            >
                No members found for
                ${esc(selectedYear)}.
            </td>

        </tr>
        `;
}


// ======================================================
// ADMIN CHECK
// ======================================================

function checkAdminAccess() {

    if (isAdminLoggedIn()) {
        return true;
    }

    const currentPage =
        window.location.pathname
            .split("/")
            .pop() || "members.html";


    sessionStorage.setItem(
        "admin_redirect",
        currentPage
    );


    window.location.href =
        "login.html";

    return false;
}


// ======================================================
// ADD MEMBER
// ======================================================

function addMember() {

    if (!checkAdminAccess()) {
        return;
    }

    window.location.href =
        "add-member.html";
}


// ======================================================
// EDIT MEMBER
// ======================================================

function editMember(id) {

    if (!checkAdminAccess()) {
        return;
    }

    const yearDB = getYearDB();

    const member = yearDB.members.find(
        x => String(x.id) === String(id)
    );

    if (!member) {
        alert("Member not found.");
        return;
    }

    // Store both ID and year
    sessionStorage.setItem(
        "edit_member_id",
        String(member.id)
    );

    sessionStorage.setItem(
        "edit_member_year",
        String(selectedYear)
    );

    window.location.href = "edit-member.html";
}


// ======================================================
// DELETE MEMBER
// ======================================================

function removeMember(id) {

    if (!checkAdminAccess()) {
        return;
    }


    const yearDB =
        getYearDB();


    const member =
        yearDB.members.find(
            x =>
                String(x.id) ===
                String(id)
        );


    if (!member) {

        alert(
            "Member not found."
        );

        return;
    }


    if (
        !confirm(
            `Delete ${member.name} from ${selectedYear}?`
        )
    ) {

        return;
    }


    yearDB.members =
        yearDB.members.filter(
            x =>
                String(x.id) !==
                String(id)
        );


    saveDB();


    renderMembers();
}


// ======================================================
// SEARCH
// ======================================================

searchInput.addEventListener(
    "input",
    renderMembers
);


// ======================================================
// STATUS FILTER
// ======================================================

statusFilter.addEventListener(
    "change",
    renderMembers
);


// ======================================================
// INITIAL LOAD
// ======================================================

renderMembers();