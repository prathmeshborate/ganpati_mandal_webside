document.getElementById("date").value = today();

document
    .getElementById("memberForm")
    .addEventListener("submit", e => {

        e.preventDefault();

        // Get selected year's database
        const yearDB = getYearDB();

        const pin =
            document
                .getElementById("pin")
                .value
                .trim();

        // Validate PIN
        if (!/^\d{4,8}$/.test(pin)) {
            alert("PIN must be 4-8 digits.");
            return;
        }

        // Create member
        const member = {
            id: Date.now().toString(),

            name:
                document
                    .getElementById("name")
                    .value
                    .trim(),

            flat:
                document
                    .getElementById("flat")
                    .value
                    .trim(),

            mobile:
                document
                    .getElementById("mobile")
                    .value
                    .trim(),

            amount:
                Number(
                    document
                        .getElementById("amount")
                        .value || 0
                ),

            status:
                document
                    .getElementById("status")
                    .value,

            mode:
                document
                    .getElementById("mode")
                    .value,

            date:
                document
                    .getElementById("date")
                    .value,

            txn:
                document
                    .getElementById("txn")
                    .value
                    .trim(),

            pin
        };

        // Save member into selected year
        yearDB.members.push(member);

        // Save database
        saveDB();

        alert(
            `Member/Vargani saved successfully for ${selectedYear}.`
        );

        location.href = "members.html";
    });