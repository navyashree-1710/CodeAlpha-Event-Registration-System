function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let eventName = document.getElementById("event").value;

    if (name === "" || email === "" || eventName === "") {
        alert("All fields are required");
        return;
    }

    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

    registrations.push({
        name: name,
        email: email,
        event: eventName
    });

    localStorage.setItem("registrations", JSON.stringify(registrations));
    display();
}

function display() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];

    registrations.forEach(r => {
        let li = document.createElement("li");
        li.textContent = r.name + " - " + r.event;
        list.appendChild(li);
    });
}

display();
