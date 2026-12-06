let savedBooking = null;
let bookingStatus = "No booking saved";
let payment = "";
let agreed = false;

const workers = {
    murugan: { name: "Murugan R", skill: "electrician", area: "Adyar", rate: 250 },
    kavitha: { name: "Kavitha S", skill: "plumber", area: "Velachery", rate: 220 },
    ravi: { name: "Ravi K", skill: "carpenter", area: "Ambattur", rate: 300 },
    anbu: { name: "Anbu M", skill: "painter", area: "Adyar", rate: 280 },
    lakshmi: { name: "Lakshmi D", skill: "domestic help", area: "Velachery", rate: 200 },
    dinesh: { name: "Dinesh P", skill: "ac technician", area: "Ambattur", rate: 350 }
};

const cleanText = (text = "") => text.trim();
const formatText = (text = "") => cleanText(text).toLowerCase();
const welcomeMessage = (name = "Guest") => `Welcome to Helpy, ${name}!`;

function choosePayment(method) {
    payment = method;
}
function toggleAgree() {
    if (agreed === true) {
        agreed = false;
    } else {
        agreed = true;
    }
}
function sayHello() {
    let name = prompt("Enter your name:");
    if (name === null) {
        document.getElementById("hello-message").textContent = " Hello! Welcome to Helpy.";
    } else {
        document.getElementById("hello-message").textContent = " " + welcomeMessage(cleanText(name));
    }
}
function findWorkers() {
    let wantedSkill = formatText(document.getElementById("service-choice").value);
    let wantedArea = formatText(document.getElementById("search-area").value);
    let result = "";
    let count = 0;

    if (wantedSkill === "") {
        alert("Please enter a service name.");
        return false;
    }

    for (let key in workers) {
        let worker = workers[key];
        if (worker.skill.includes(wantedSkill) || wantedSkill.includes(worker.skill)) {
            if (wantedArea === "" || formatText(worker.area).includes(wantedArea)) {
                result += `${worker.name} - ${worker.skill} - ${worker.area} - Rs ${worker.rate}/hour<br>`;
                count++;
            }
        }
    }

    if (count === 0) {
        result = "No sample worker matched. Try another service or leave the area blank.";
    }
    document.getElementById("worker-results").innerHTML = result;
}

function bookService() {
    let customerName = cleanText(document.getElementById("customer-name").value);
    let phone = cleanText(document.getElementById("customer-phone").value);
    let worker = cleanText(document.getElementById("booking-worker").value);
    let date = document.getElementById("booking-date").value;
    let hours = document.getElementById("booking-hours").value;
    let address = cleanText(document.getElementById("booking-address").value);

    if (customerName === "" || phone.length != 10 || worker === "" || date === "" || address === "" || payment === "" || agreed === false) {
        alert("Please complete the required fields, choose a payment method and accept the fair-rate terms.");
        return false;
    }

    if (confirm("Confirm this sample booking?") === false) {
        document.getElementById("booking-receipt").textContent = "Booking was not confirmed.";
        return false;
    }

    savedBooking = {
        customer: customerName,
        phone: phone,
        worker: worker,
        date: date,
        hours: hours,
        payment: payment,
        address: address
    };
    bookingStatus = "Booking confirmed";
    document.getElementById("booking-receipt").innerHTML =
        `Booking confirmed!<br>Customer: ${customerName}<br>Worker: ${worker}<br>Date: ${date}<br>Hours: ${hours}<br>Payment: ${payment}<br>Status: ${bookingStatus}`;
}

function showBooking() {
    let phone = cleanText(document.getElementById("booking-search-phone").value);
    if (savedBooking === null || phone != savedBooking.phone) {
        document.getElementById("my-booking-output").textContent = "No matching booking found in this page session.";
    } else {
        document.getElementById("my-booking-output").innerHTML =
            `Customer: ${savedBooking.customer}<br>Worker: ${savedBooking.worker}<br>Date: ${savedBooking.date}<br>Status: ${bookingStatus}`;
    }
}

function cancelBooking() {
    if (savedBooking === null) {
        alert("There is no booking to cancel.");
        return;
    }
    if (confirm("Are you sure you want to cancel this sample booking?")) {
        bookingStatus = "Cancelled";
        document.getElementById("my-booking-output").textContent = "Booking status: Cancelled";
        document.getElementById("booking-receipt").textContent = "This sample booking has been cancelled.";
        savedBooking = null;
    }
}

function joinWorker() {
    let name = cleanText(document.getElementById("worker-name").value);
    let skill = cleanText(document.getElementById("worker-skill").value);
    let area = cleanText(document.getElementById("worker-area").value);
    let rate = document.getElementById("worker-rate").value;
    let password = document.getElementById("worker-password").value;
    if (name === "" || skill === "" || area === "" || rate === "") {
        alert("Please complete the worker interest form.");
        return false;
    }
    if (password.length < 6) {
        alert("The password must have at least 6 characters.");
        return false;
    }
    document.getElementById("worker-join-output").textContent =
        `Thank you, ${name.toUpperCase()}. Your ${skill.toLowerCase()} interest for ${area} has been recorded on this page only. Requested rate: Rs ${rate}/hour.`;
}
