// ======================================================
// MEMBERS / VARGANI
// Ganpati Mandal Website
// Firebase Realtime Database
// NO LOGIN / NO AUTHENTICATION
// ======================================================


// ======================================================
// GLOBAL DATA
// ======================================================

let members = [];


// ======================================================
// ELEMENTS
// ======================================================

const searchInput =
    document.getElementById("search");

const statusFilter =
    document.getElementById("statusFilter");


// ======================================================
// LOADER
// ======================================================

function showMembersLoader() {

    const loader =
        document.getElementById(
            "membersLoader"
        );


    if (loader) {

        loader.classList.remove(
            "hidden"
        );

    }

}


function hideMembersLoader() {

    const loader =
        document.getElementById(
            "membersLoader"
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

function waitForFirebase() {

    return new Promise(function(resolve, reject) {

        let attempts = 0;

        const maxAttempts = 100;


        function check() {

            if (
                window.firebaseDB &&
                window.firebaseRef &&
                window.firebaseGet &&
                window.firebaseRemove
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
// LOAD MEMBERS FROM FIREBASE
// ======================================================

async function loadMembers() {

    // Show loader before doing anything
    showMembersLoader();


    try {

        // ==================================================
        // WAIT FOR FIREBASE
        // ==================================================

        await waitForFirebase();


        // ==================================================
        // GET SELECTED YEAR
        // ==================================================

        const year =
            String(
                window.selectedYear
            );


        console.log(
            "Loading members for:",
            year
        );


        // ==================================================
        // FIREBASE REFERENCE
        // ==================================================

        const membersRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                year +
                "/members"
            );


        // ==================================================
        // GET DATA
        // ==================================================

        const snapshot =
            await window.firebaseGet(
                membersRef
            );


        // Reset members
        members = [];


        // ==================================================
        // NO DATA
        // ==================================================

        if (!snapshot.exists()) {

            console.log(
                "No members found for:",
                year
            );


            renderMembers();


            // Hide loader
            hideMembersLoader();


            return;

        }


        // ==================================================
        // GET FIREBASE DATA
        // ==================================================

        const data =
            snapshot.val();


        Object.keys(data).forEach(
            function(key) {

                const member =
                    data[key];


                if (!member) {

                    return;

                }


                members.push({

                    ...member,

                    id:
                        member.id ||
                        key

                });

            }
        );


        // ==================================================
        // NEWEST FIRST
        // ==================================================

        members.sort(
            function(a, b) {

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


        // ==================================================
        // DEBUG
        // ==================================================

        console.log(
            "Members loaded:",
            members.length
        );


        console.log(
            "Members data:",
            members
        );


        // ==================================================
        // RENDER
        // ==================================================

        renderMembers();


        // ==================================================
        // HIDE LOADER
        // ==================================================

        hideMembersLoader();

    }


    catch (error) {

        // ==================================================
        // ERROR
        // ==================================================

        console.error(
            "Failed to load members:",
            error
        );


        const table =
            document.getElementById(
                "memberTable"
            );


        if (table) {

            table.innerHTML = `

                <tr>

                    <td
                        colspan="9"
                        class="empty"
                    >

                        Failed to load members.

                        <br><br>

                        ${esc(
                            error.message
                        )}

                    </td>

                </tr>

            `;

        }


        // ==================================================
        // IMPORTANT:
        // HIDE LOADER EVEN WHEN ERROR OCCURS
        // ==================================================

        hideMembersLoader();


        alert(
            "Failed to load Vargani data.\n\n" +
            error.message
        );

    }

}


// ======================================================
// RENDER MEMBERS
// ======================================================

function renderMembers() {

    // ==================================================
    // SEARCH
    // ==================================================

    const query =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


    // ==================================================
    // STATUS
    // ==================================================

    const status =
        statusFilter
            ? statusFilter.value
            : "";


    // ==================================================
    // FILTER
    // ==================================================

    const filtered =
        members.filter(
            function(member) {

                const searchText = `

                    ${member.name || ""}

                    ${member.flat || ""}

                    ${member.mobile || ""}

                    ${member.txn || ""}

                    ${member.mode || ""}

                `.toLowerCase();


                return (

                    (
                        !status ||
                        member.status === status
                    )

                    &&

                    searchText.includes(
                        query
                    )

                );

            }
        );


    // ==================================================
    // PAID MEMBERS
    // ==================================================

    const paidMembers =
        members.filter(
            function(member) {

                return (
                    member.status === "Paid"
                );

            }
        );


    // ==================================================
    // PENDING MEMBERS
    // ==================================================

    const pendingMembers =
        members.filter(
            function(member) {

                return (
                    member.status === "Pending"
                );

            }
        );


    // ==================================================
    // COLLECTION
    // ==================================================

    const collection =
        paidMembers.reduce(
            function(sum, member) {

                return (

                    sum +

                    Number(
                        member.amount || 0
                    )

                );

            },
            0
        );


    // ==================================================
    // CARDS
    // ==================================================

    const totalMembers =
        document.getElementById(
            "totalMembers"
        );


    const paidMembersElement =
        document.getElementById(
            "paidMembers"
        );


    const pendingMembersElement =
        document.getElementById(
            "pendingMembers"
        );


    const memberCollection =
        document.getElementById(
            "memberCollection"
        );


    if (totalMembers) {

        totalMembers.textContent =
            members.length;

    }


    if (paidMembersElement) {

        paidMembersElement.textContent =
            paidMembers.length;

    }


    if (pendingMembersElement) {

        pendingMembersElement.textContent =
            pendingMembers.length;

    }


    if (memberCollection) {

        memberCollection.textContent =
            money(collection);

    }


    // ==================================================
    // TABLE
    // ==================================================

    const table =
        document.getElementById(
            "memberTable"
        );


    if (!table) {

        return;

    }


    // ==================================================
    // NO RESULTS
    // ==================================================

    if (!filtered.length) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="9"
                    class="empty"
                >

                    No members found for
                    ${esc(
                        window.selectedYear
                    )}.

                </td>

            </tr>

        `;

        return;

    }


    // ==================================================
    // RENDER ROWS
    // ==================================================

    table.innerHTML =

        filtered.map(
            function(member, index) {

                return `

                    <tr>

                        <td>
                            ${index + 1}
                        </td>


                        <td>

                            <b>
                                ${esc(
                                    member.name ||
                                    "-"
                                )}
                            </b>

                        </td>


                        <td>

                            ${esc(
                                member.flat ||
                                "-"
                            )}

                        </td>


                        <td>

                            ${esc(
                                member.mobile ||
                                "-"
                            )}

                        </td>


                        <td>

                            <b>
                                ${money(
                                    member.amount
                                )}
                            </b>

                        </td>


                        <td>

                            <span
                                class="status ${String(
                                    member.status ||
                                    ""
                                ).toLowerCase()}"
                            >

                                ${esc(
                                    member.status ||
                                    "-"
                                )}

                            </span>

                        </td>


                        <td>

                            ${esc(
                                member.date ||
                                "-"
                            )}

                        </td>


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


                        <td>

                            <div
                                class="action-buttons"
                            >

                                <button
                                    class="btn secondary"
                                    onclick="editMember('${member.id}')"
                                >
                                    ✏️ Edit
                                </button>


                                <button
                                    class="btn danger"
                                    onclick="removeMember('${member.id}')"
                                >
                                    🗑️ Delete
                                </button>

                            </div>

                        </td>

                    </tr>

                `;

            }
        )

        .join("");

}


// ======================================================
// ADD MEMBER
// ======================================================

function addMember() {

    window.location.href =
        "add-member.html";

}


window.addMember =
    addMember;


// ======================================================
// EDIT MEMBER
// ======================================================

function editMember(id) {

    sessionStorage.setItem(
        "edit_member_id",
        String(id)
    );


    sessionStorage.setItem(
        "edit_member_year",
        String(
            window.selectedYear
        )
    );


    window.location.href =
        "edit-member.html";

}


window.editMember =
    editMember;


// ======================================================
// DELETE MEMBER
// ======================================================

async function removeMember(id) {

    const member =
        members.find(
            function(item) {

                return (
                    String(item.id) ===
                    String(id)
                );

            }
        );


    if (!member) {

        alert(
            "Member not found."
        );

        return;

    }


    const confirmed =
        confirm(
            "Delete " +
            member.name +
            " from " +
            window.selectedYear +
            "?"
        );


    if (!confirmed) {

        return;

    }


    try {

        // ==================================================
        // SHOW LOADER WHILE DELETING
        // ==================================================

        showMembersLoader();


        await waitForFirebase();


        const year =
            String(
                window.selectedYear
            );


        const memberRef =
            window.firebaseRef(
                window.firebaseDB,
                "years/" +
                year +
                "/members/" +
                id
            );


        await window.firebaseRemove(
            memberRef
        );


        console.log(
            "Member deleted:",
            id
        );


        // ==================================================
        // REMOVE FROM LOCAL ARRAY
        // ==================================================

        members =
            members.filter(
                function(item) {

                    return (
                        String(item.id) !==
                        String(id)
                    );

                }
            );


        // ==================================================
        // RENDER
        // ==================================================

        renderMembers();


        // ==================================================
        // HIDE LOADER
        // ==================================================

        hideMembersLoader();


        // ==================================================
        // SUCCESS MESSAGE
        // ==================================================

        if (
            typeof showToast ===
            "function"
        ) {

            showToast(
                "Vargani deleted successfully."
            );

        }

        else {

            alert(
                "Vargani deleted successfully."
            );

        }

    }


    catch (error) {

        console.error(
            "Delete member error:",
            error
        );


        // Hide loader on error
        hideMembersLoader();


        alert(
            "Failed to delete Vargani.\n\n" +
            error.message
        );

    }

}


window.removeMember =
    removeMember;


// ======================================================
// SEARCH
// ======================================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        renderMembers
    );

}


// ======================================================
// STATUS FILTER
// ======================================================

if (statusFilter) {

    statusFilter.addEventListener(
        "change",
        renderMembers
    );

}


// ======================================================
// INITIAL LOAD
// ======================================================

document.addEventListener(
    "DOMContentLoaded",
    async function() {

        console.log(
            "Members page loaded."
        );


        // Show loader immediately
        showMembersLoader();


        try {

            await loadMembers();

        }

        catch (error) {

            console.error(
                error
            );


            hideMembersLoader();

        }

    }
);