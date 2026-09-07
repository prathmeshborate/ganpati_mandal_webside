// ======================================================
// MEMBERS / VARGANI
// Ganpati Mandal Website
// Firebase Realtime Database
// PUBLIC VIEW
// ADMIN ONLY: ADD / EDIT / DELETE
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
// ADMIN CHECK
// ======================================================

function checkMembersAdminAccess() {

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

function showAdminRequiredToast() {

    if (
        typeof window.showToast ===
        "function"
    ) {

        window.showToast(
            "Admin access required."
        );

        return;

    }


    // Fallback toast
    let toast =
        document.getElementById(
            "membersAdminToast"
        );


    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.id =
            "membersAdminToast";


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
        window.membersToastTimer
    );


    window.membersToastTimer =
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

function waitForFirebase() {

    return new Promise(
        function(resolve, reject) {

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


                if (
                    attempts >=
                    maxAttempts
                ) {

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

        }
    );

}


// ======================================================
// LOAD MEMBERS FROM FIREBASE
// ======================================================

async function loadMembers() {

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


        members = [];


        // ==================================================
        // NO DATA
        // ==================================================

        if (
            !snapshot.exists()
        ) {

            console.log(
                "No members found for:",
                year
            );


            renderMembers();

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
        // SORT BY VARGANI AMOUNT
        // BIG AMOUNT FIRST → LOW AMOUNT LAST
        // ==================================================

        // members.sort(
        //     function(a, b) {

        //         return (
        //             Number(b.amount || 0) -
        //             Number(a.amount || 0)
        //         );

        //     }
        // );

        members.sort(
    function(a, b) {

        const amountA =
            String(a.amount || "").trim();

        const amountB =
            String(b.amount || "").trim();


        const numericA =
            amountA !== "" &&
            !isNaN(amountA);

        const numericB =
            amountB !== "" &&
            !isNaN(amountB);


        // ==============================================
        // DENAGI / TEXT FIRST
        // ==============================================

        if (
            !numericA &&
            numericB
        ) {

            return -1;

        }


        if (
            numericA &&
            !numericB
        ) {

            return 1;

        }


        // ==============================================
        // BOTH DENAGI / TEXT
        // ==============================================

        if (
            !numericA &&
            !numericB
        ) {

            return 0;

        }


        // ==============================================
        // BOTH NUMERIC
        // BIG AMOUNT FIRST
        // ==============================================

        return (
            Number(amountB) -
            Number(amountA)
        );

    }
);


        console.log(
            "Members loaded:",
            members.length
        );


        renderMembers();


        hideMembersLoader();

    }


    catch (error) {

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

    // const collection =
    //     paidMembers.reduce(
    //         function(sum, member) {

    //             return (

    //                 sum +

    //                 Number(
    //                     member.amount || 0
    //                 )

    //             );

    //         },
    //         0
    //     );

    const collection =
    paidMembers.reduce(
        function(sum, member) {

            const value =
                String(
                    member.amount || ""
                ).trim();


            // ==========================================
            // ONLY NUMERIC VALUES ARE CALCULATED
            // ==========================================

            if (
                value !== "" &&
                !isNaN(value)
            ) {

                return (
                    sum +
                    Number(value)
                );

            }


            // ==========================================
            // DENAGI / TEXT
            // DO NOT ADD TO VARGANI TOTAL
            // ==========================================

            return sum;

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
    // ADMIN STATUS
    // ==================================================

    const isAdmin =
        checkMembersAdminAccess();


    // ==================================================
    // RENDER ROWS
    // ==================================================

    table.innerHTML =

        filtered.map(
            function(member, index) {

                // ==========================================
                // ADMIN ACTIONS
                // ==========================================

                let actionHTML;


                if (isAdmin) {

                    actionHTML = `

                        <div
                            class="action-buttons"
                        >

                            <button
                                type="button"
                                class="btn secondary"
                                onclick="editMember('${esc(member.id)}')"
                            >
                                ✏️ Edit
                            </button>


                            <button
                                type="button"
                                class="btn danger"
                                onclick="removeMember('${esc(member.id)}')"
                            >
                                🗑️ Delete
                            </button>

                        </div>

                    `;

                }

                else {

                    actionHTML = `

                        <button
                            type="button"
                            class="btn secondary"
                            onclick="requestMemberAdminAccess()"
                        >
                            🔐 Admin
                        </button>

                    `;

                }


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

        ${
            (
                member.amount !== undefined &&
                member.amount !== null &&
                String(member.amount).trim() !== ""
            )

            ?

            (
                !isNaN(
                    String(member.amount).trim()
                )

                ?

                money(
                    Number(
                        String(member.amount).trim()
                    )
                )

                :

                esc(
                    String(member.amount)
                )
            )

            :

            "-"

        }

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
                                member.status ===
                                "Paid"

                                ?

                                `

                                <button
                                    type="button"
                                    class="btn secondary"
                                    onclick='receipt(${JSON.stringify(member)}')'
                                >
                                    🧾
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

function requestMemberAdminAccess() {

    showAdminRequiredToast();

}


window.requestMemberAdminAccess =
    requestMemberAdminAccess;


// ======================================================
// ADD MEMBER
// ======================================================

function addMember() {

    if (
        !checkMembersAdminAccess()
    ) {

        showAdminRequiredToast();

        return;

    }


    window.location.href =
        "add-member.html";

}


window.addMember =
    addMember;


// ======================================================
// EDIT MEMBER
// ======================================================

function editMember(id) {

    // ==================================================
    // ADMIN ONLY
    // ==================================================

    if (
        !checkMembersAdminAccess()
    ) {

        showAdminRequiredToast();

        return;

    }


    // ==================================================
    // SAVE MEMBER
    // ==================================================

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


    // ==================================================
    // OPEN EDIT PAGE
    // ==================================================

    window.location.href =
        "edit-member.html";

}


window.editMember =
    editMember;


// ======================================================
// DELETE MEMBER
// ======================================================

async function removeMember(id) {

    // ==================================================
    // ADMIN ONLY
    // ==================================================

    if (
        !checkMembersAdminAccess()
    ) {

        showAdminRequiredToast();

        return;

    }


    // ==================================================
    // FIND MEMBER
    // ==================================================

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


    // ==================================================
    // CONFIRM
    // ==================================================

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
        // SHOW LOADER
        // ==================================================

        showMembersLoader();


        // ==================================================
        // WAIT FIREBASE
        // ==================================================

        await waitForFirebase();


        const year =
            String(
                window.selectedYear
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
                id
            );


        // ==================================================
        // DELETE FROM FIREBASE
        // ==================================================

        await window.firebaseRemove(
            memberRef
        );


        console.log(
            "Member deleted:",
            id
        );


        // ==================================================
        // REMOVE LOCAL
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
        // SUCCESS TOAST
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