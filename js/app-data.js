// ======================================================
// APP DATA
// Firebase Realtime Database
// ======================================================


// ======================================================
// WAIT FOR FIREBASE
// ======================================================

function waitForFirebase() {

    return new Promise(
        function (resolve) {

            if (
                window.firebaseReady &&
                window.firebaseDB
            ) {

                resolve();

                return;
            }


            window.addEventListener(
                "firebase-ready",
                function () {

                    resolve();

                },
                {
                    once: true
                }
            );

        }
    );
}


// ======================================================
// YEAR PATHS
// ======================================================

function yearPath(
    child
) {

    return `years/${selectedYear}/${child}`;

}


function membersPath() {

    return yearPath(
        "members"
    );

}


function expensesPath() {

    return yearPath(
        "expenses"
    );

}


function settingsPath() {

    return yearPath(
        "settings"
    );

}


// ======================================================
// REFERENCES
// ======================================================

async function getMembersRef() {

    await waitForFirebase();

    return firebaseRef(
        firebaseDB,
        membersPath()
    );

}


async function getExpensesRef() {

    await waitForFirebase();

    return firebaseRef(
        firebaseDB,
        expensesPath()
    );

}


async function getSettingsRef() {

    await waitForFirebase();

    return firebaseRef(
        firebaseDB,
        settingsPath()
    );

}


// ======================================================
// SNAPSHOT → ARRAY
// ======================================================

function snapshotToArray(
    snapshot
) {

    const data =
        snapshot.val();


    if (!data) {

        return [];
    }


    return Object.entries(
        data
    ).map(
        function ([id, value]) {

            return {

                id,

                ...(value || {})

            };

        }
    );

}


// ======================================================
// GET MEMBERS ONCE
// ======================================================

async function getMembers() {

    const dbRef =
        await getMembersRef();


    const snapshot =
        await firebaseGet(
            dbRef
        );


    return snapshotToArray(
        snapshot
    );
}


// ======================================================
// GET EXPENSES ONCE
// ======================================================

async function getExpenses() {

    const dbRef =
        await getExpensesRef();


    const snapshot =
        await firebaseGet(
            dbRef
        );


    return snapshotToArray(
        snapshot
    );
}


// ======================================================
// LISTEN MEMBERS
// ======================================================

async function listenMembers(
    callback
) {

    const dbRef =
        await getMembersRef();


    return firebaseOnValue(
        dbRef,
        function (snapshot) {

            callback(
                snapshotToArray(
                    snapshot
                )
            );

        }
    );
}


// ======================================================
// LISTEN EXPENSES
// ======================================================

async function listenExpenses(
    callback
) {

    const dbRef =
        await getExpensesRef();


    return firebaseOnValue(
        dbRef,
        function (snapshot) {

            callback(
                snapshotToArray(
                    snapshot
                )
            );

        }
    );
}


// ======================================================
// ADD EXPENSE
// ======================================================

async function addExpense(
    expense
) {

    const dbRef =
        await getExpensesRef();


    const newRef =
        firebasePush(
            dbRef
        );


    await firebaseSet(
        newRef,
        expense
    );


    return newRef.key;
}


// ======================================================
// DELETE EXPENSE
// ======================================================

async function deleteExpense(
    id
) {

    const dbRef =
        firebaseRef(
            firebaseDB,
            `${expensesPath()}/${id}`
        );


    await firebaseRemove(
        dbRef
    );
}


// ======================================================
// ADD MEMBER
// ======================================================

async function addMember(
    member
) {

    const dbRef =
        await getMembersRef();


    const newRef =
        firebasePush(
            dbRef
        );


    await firebaseSet(
        newRef,
        member
    );


    return newRef.key;
}


// ======================================================
// DELETE MEMBER
// ======================================================

async function deleteMember(
    id
) {

    const dbRef =
        firebaseRef(
            firebaseDB,
            `${membersPath()}/${id}`
        );


    await firebaseRemove(
        dbRef
    );
}


// ======================================================
// SETTINGS
// ======================================================

async function getSettings() {

    const dbRef =
        await getSettingsRef();


    const snapshot =
        await firebaseGet(
            dbRef
        );


    return snapshot.val() || {

        name:
            "युवा परिवर्तन सार्वजनिक गणेशोत्सव मंडळ",

        year:
            selectedYear

    };
}


// ======================================================
// EXPORT GLOBAL
// ======================================================

window.waitForFirebase =
    waitForFirebase;

window.getMembers =
    getMembers;

window.getExpenses =
    getExpenses;

window.listenMembers =
    listenMembers;

window.listenExpenses =
    listenExpenses;

window.addExpense =
    addExpense;

window.deleteExpense =
    deleteExpense;

window.addMember =
    addMember;

window.deleteMember =
    deleteMember;

window.getSettings =
    getSettings;