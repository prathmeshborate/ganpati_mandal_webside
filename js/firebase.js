// ======================================================
// FIREBASE INITIALIZATION
// Ganpati Mandal Website
// Database + Storage ONLY
// NO AUTHENTICATION
// ======================================================

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";


import {
    getDatabase,
    ref,
    push,
    set,
    get,
    remove,
    update,
    onValue
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";


import {
    getStorage,
    ref as storageRef,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-storage.js";


// ======================================================
// FIREBASE CONFIG
// ======================================================

const firebaseConfig = {

    apiKey:
        "AIzaSyCG_7bI-ZMUmIj8SF7-zj_k6mXZX21pNWo",

    authDomain:
        "yuva-parivartan-4e104.firebaseapp.com",

    databaseURL:
        "https://yuva-parivartan-4e104-default-rtdb.firebaseio.com",

    projectId:
        "yuva-parivartan-4e104",

    storageBucket:
        "yuva-parivartan-4e104.firebasestorage.app",

    messagingSenderId:
        "444129833809",

    appId:
        "1:444129833809:web:970e0e3b8b827c6d665970",

    measurementId:
        "G-D3PM4VF7JT"

};


// ======================================================
// INITIALIZE FIREBASE
// ======================================================

const app =
    initializeApp(firebaseConfig);


const db =
    getDatabase(app);


const storage =
    getStorage(app);


// ======================================================
// GLOBAL FIREBASE OBJECTS
// ======================================================

window.firebaseApp =
    app;


window.firebaseDB =
    db;


window.firebaseStorage =
    storage;


// ======================================================
// DATABASE
// ======================================================

window.firebaseRef =
    ref;


window.firebasePush =
    push;


window.firebaseSet =
    set;


window.firebaseGet =
    get;


window.firebaseRemove =
    remove;


window.firebaseUpdate =
    update;


window.firebaseOnValue =
    onValue;


// ======================================================
// STORAGE
// ======================================================

window.firebaseStorageRef =
    storageRef;


window.firebaseUploadBytes =
    uploadBytes;


window.firebaseGetDownloadURL =
    getDownloadURL;


window.firebaseDeleteObject =
    deleteObject;


// ======================================================
// FIREBASE READY
// ======================================================

window.firebaseReady =
    true;


console.log(
    "Firebase Database + Storage initialized."
);