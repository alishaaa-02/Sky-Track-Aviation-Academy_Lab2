/* ===========================
   MODAL FUNCTIONS
=========================== */

function openModal() {
    document.getElementById("myModal").style.display = "block";
}

function closeModal() {
    document.getElementById("myModal").style.display = "none";
}

/* Close modal when user clicks outside it */
window.onclick = function (event) {
    let modal = document.getElementById("myModal");

    if (event.target == modal) {
        modal.style.display = "none";
    }
};


/* ===========================
   GEOLOCATION API
=========================== */

function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            showPosition,
            showError
        );

    }
    else {

        document.getElementById("location").innerHTML =
            "Geolocation is not supported by this browser.";

    }
}

function showPosition(position) {

    document.getElementById("location").innerHTML =

        "<strong>Latitude:</strong> " +
        position.coords.latitude +

        "<br><strong>Longitude:</strong> " +
        position.coords.longitude;
}

function showError(error) {

    switch (error.code) {

        case error.PERMISSION_DENIED:

            document.getElementById("location").innerHTML =
                "Location access denied by user.";

            break;

        case error.POSITION_UNAVAILABLE:

            document.getElementById("location").innerHTML =
                "Location information unavailable.";

            break;

        case error.TIMEOUT:

            document.getElementById("location").innerHTML =
                "Request timed out.";

            break;

        default:

            document.getElementById("location").innerHTML =
                "An unknown error occurred.";

    }
}


/* ===========================
   LOCAL STORAGE API
   LIGHT / DARK THEME
=========================== */

function toggleTheme() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        localStorage.setItem("theme", "dark");

    }
    else {

        localStorage.setItem("theme", "light");

    }
}


/* ===========================
   SESSION STORAGE API
=========================== */

function saveSession() {

    let traineeName = document.getElementById("traineeName").value;

    if (traineeName === "") {

        alert("Please enter a trainee name.");

        return;
    }

    sessionStorage.setItem("trainee", traineeName);

    alert("Trainee name saved successfully!");
}

function showSession() {

    let savedName = sessionStorage.getItem("trainee");

    if (savedName === null) {

        document.getElementById("sessionOutput").innerHTML =
            "No trainee name found.";

    }
    else {

        document.getElementById("sessionOutput").innerHTML =
            "Saved Name: " + savedName;

    }
}


/* ===========================
   DRAG AND DROP API
=========================== */

function allowDrop(event) {

    event.preventDefault();
}

function drag(event) {

    event.dataTransfer.setData(
        "text",
        event.target.id
    );
}

function drop(event) {

    event.preventDefault();

    let data = event.dataTransfer.getData("text");

    event.target.appendChild(
        document.getElementById(data)
    );
}


/* ===========================
   NOTIFICATION API
=========================== */

function showNotification() {

    if (!("Notification" in window)) {

        alert("Notifications are not supported.");

        return;
    }

    if (Notification.permission === "granted") {

        new Notification(
            "Pilot Training Reminder",
            {
                body: "Don't forget your simulator session today!"
            }
        );
    }

    else if (Notification.permission !== "denied") {

        Notification.requestPermission()

            .then(function (permission) {

                if (permission === "granted") {

                    new Notification(
                        "Pilot Training Reminder",
                        {
                            body: "Don't forget your simulator session today!"
                        }
                    );
                }
            });
    }

    else {

        alert("Notification permission denied.");

    }
}


/* ===========================
   APPLY SAVED THEME
=========================== */

window.onload = function () {

    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

    }
};