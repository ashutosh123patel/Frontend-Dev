const form = document.getElementById("bookingForm");
const ticketOutput = document.getElementById("ticketOutput");

function validate(input, regex, msgBox, message) {
    if (regex.test(input.value)) {
        input.classList.add("success");
        input.classList.remove("error");
        msgBox.innerText = "";
        return true;
    }
    input.classList.add("error");
    input.classList.remove("success");
    msgBox.innerText = message;
    return false;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const seats = document.getElementById("seats");

    const nameMsg = document.getElementById("nameMsg");
    const emailMsg = document.getElementById("emailMsg");
    const seatsMsg = document.getElementById("seatsMsg");

    const v1 = validate(name, /^[A-Za-z ]+$/, nameMsg, "Name must contain alphabets only");
    const v2 = validate(email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/, emailMsg, "Invalid email");
    const v3 = validate(seats, /^([1-9]|10)$/, seatsMsg, "Seats must be 1 to 10");

    if (v1 && v2 && v3) {
        const booking = {
            name: name.value,
            email: email.value,
            seats: seats.value
        };

        ticketOutput.innerText = 
            `Ticket Booked: ${booking.name}, ${booking.email}, Seats: ${booking.seats}`;
    }
});
