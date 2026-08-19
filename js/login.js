// ======================================================
// LOGIN.JS
// Firebase Admin Login
// ======================================================


document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "Login page loaded."
        );


        // ==================================================
        // GET ELEMENTS
        // ==================================================

        const loginForm =
            document.getElementById(
                "loginForm"
            );


        const emailInput =
            document.getElementById(
                "adminEmail"
            );


        const passwordInput =
            document.getElementById(
                "adminPassword"
            );


        const loginButton =
            document.getElementById(
                "loginButton"
            );


        const loginError =
            document.getElementById(
                "loginError"
            );


        if (!loginForm) {

            console.error(
                "loginForm not found."
            );

            return;
        }


        // ==================================================
        // PREVENT BROWSER AUTOFILL
        // ==================================================

        clearLoginFields();


        // ==================================================
        // WAIT FOR FIREBASE
        // ==================================================

        waitForFirebaseReady()
            .then(
                function () {

                    console.log(
                        "Firebase ready."
                    );


                    setupLogin();

                }
            )
            .catch(
                function (error) {

                    console.error(
                        "Firebase initialization failed:",
                        error
                    );


                    showLoginError(
                        "Firebase initialization failed: " +
                        error.message
                    );

                }
            );


        // ==================================================
        // CLEAR LOGIN FIELDS
        // ==================================================

        function clearLoginFields() {

            if (emailInput) {

                emailInput.value = "";

            }


            if (passwordInput) {

                passwordInput.value = "";

            }

        }


        // ==================================================
        // WAIT FOR FIREBASE
        // ==================================================

        function waitForFirebaseReady() {

            return new Promise(
                function (resolve, reject) {

                    let attempts = 0;

                    const maxAttempts = 100;


                    const timer =
                        setInterval(
                            function () {

                                attempts++;


                                // ----------------------------------
                                // FIREBASE IS READY
                                // ----------------------------------

                                if (

                                    window.firebaseAuth &&

                                    window.firebaseSignInWithEmailAndPassword

                                ) {

                                    clearInterval(
                                        timer
                                    );


                                    resolve();

                                    return;
                                }


                                // ----------------------------------
                                // TIMEOUT
                                // ----------------------------------

                                if (
                                    attempts >=
                                    maxAttempts
                                ) {

                                    clearInterval(
                                        timer
                                    );


                                    reject(
                                        new Error(
                                            "Firebase did not initialize. Check firebase.js."
                                        )
                                    );

                                }

                            },
                            100
                        );

                }
            );

        }


        // ==================================================
        // SETUP LOGIN
        // ==================================================

        function setupLogin() {


            // ==================================================
            // CHECK EXISTING FIREBASE LOGIN
            // ==================================================

            if (
                window.firebaseAuth &&
                window.firebaseAuth.currentUser
            ) {

                console.log(
                    "Already logged in:",
                    window.firebaseAuth.currentUser.email
                );


                redirectAfterLogin();

                return;
            }


            // ==================================================
            // LOGIN SUBMIT
            // ==================================================

            loginForm.addEventListener(
                "submit",
                async function (event) {

                    event.preventDefault();


                    // ------------------------------------------
                    // GET VALUES
                    // ------------------------------------------

                    const email =
                        emailInput.value.trim();


                    const password =
                        passwordInput.value;


                    // ------------------------------------------
                    // VALIDATION
                    // ------------------------------------------

                    if (!email) {

                        showLoginError(
                            "Please enter email."
                        );


                        emailInput.focus();

                        return;
                    }


                    if (!password) {

                        showLoginError(
                            "Please enter password."
                        );


                        passwordInput.focus();

                        return;
                    }


                    // ------------------------------------------
                    // BUTTON
                    // ------------------------------------------

                    loginButton.disabled =
                        true;


                    loginButton.textContent =
                        "🔄 Logging in...";


                    clearLoginError();


                    try {

                        console.log(
                            "Attempting Firebase login..."
                        );


                        // ======================================
                        // FIREBASE LOGIN
                        // ======================================

                        const result =
                            await window.firebaseSignInWithEmailAndPassword(
                                window.firebaseAuth,
                                email,
                                password
                            );


                        console.log(
                            "Login successful:",
                            result.user.email
                        );


                        // ======================================
                        // SESSION
                        // ======================================

                        sessionStorage.setItem(
                            "admin_logged_in",
                            "true"
                        );


                        // ======================================
                        // CLEAR PASSWORD FROM FORM
                        // ======================================

                        passwordInput.value =
                            "";


                        // ======================================
                        // REDIRECT
                        // ======================================

                        redirectAfterLogin();

                    }


                    catch (error) {

                        console.error(
                            "Firebase login error:",
                            error
                        );


                        let message =
                            "Login failed.";


                        switch (
                            error.code
                        ) {

                            case "auth/invalid-credential":

                                message =
                                    "Invalid email or password.";

                                break;


                            case "auth/invalid-email":

                                message =
                                    "Invalid email address.";

                                break;


                            case "auth/user-not-found":

                                message =
                                    "User not found.";

                                break;


                            case "auth/wrong-password":

                                message =
                                    "Incorrect password.";

                                break;


                            case "auth/operation-not-allowed":

                                message =
                                    "Email/Password authentication is not enabled in Firebase.";

                                break;


                            case "auth/unauthorized-domain":

                                message =
                                    "This domain is not authorized in Firebase.";

                                break;


                            case "auth/too-many-requests":

                                message =
                                    "Too many login attempts. Try again later.";

                                break;


                            case "auth/network-request-failed":

                                message =
                                    "Network error. Check your internet connection.";

                                break;


                            default:

                                message =
                                    error.message ||
                                    "Login failed.";

                        }


                        showLoginError(
                            message
                        );


                        loginButton.disabled =
                            false;


                        loginButton.textContent =
                            "🔓 Login as Admin";

                    }

                }
            );

        }


        // ==================================================
        // SHOW ERROR
        // ==================================================

        function showLoginError(
            message
        ) {

            if (!loginError) {

                return;
            }


            loginError.textContent =
                message;


            loginError.style.display =
                "block";

        }


        // ==================================================
        // CLEAR ERROR
        // ==================================================

        function clearLoginError() {

            if (!loginError) {

                return;
            }


            loginError.textContent =
                "";


            loginError.style.display =
                "none";

        }


        // ==================================================
        // REDIRECT
        // ==================================================

        function redirectAfterLogin() {

            const redirect =
                sessionStorage.getItem(
                    "admin_redirect"
                );


            sessionStorage.removeItem(
                "admin_redirect"
            );


            if (
                redirect &&
                redirect !== "login.html"
            ) {

                window.location.replace(
                    redirect
                );

                return;
            }


            window.location.replace(
                "index.html"
            );

        }

    }
);