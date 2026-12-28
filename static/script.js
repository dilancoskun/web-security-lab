const button = document.getElementById("loginButton");
button.addEventListener("click", function() {
    const username = document.getElementById("username").value;
    const passwort = document.getElementById("passwort").value;
    if (username === "")
        alert("Bitte Benutzername eingeben");

    else if (passwort === "")
        alert("Bitte Passwort eingeben")
    else{
        console.log("Validierung erfolgreich")
    }
});

fetch("/api/status")
    .then(response => response.json())
    .then(data => {
        document.getElementById("serverStatus").textContent = "Serverstatus: " + data.status;
        document.getElementById("serverStatus").style.color = "#4ade80"; 
    })
    .catch(error => {
        document.getElementById("serverStatus").textContent = "Serverstatus: offline";
        document.getElementById("serverStatus").style.color = "#ef4444";
        console.error(error)
    })

fetch("/api/test",{
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        message: "Hallo Backend"
    })
})
    .then(response => {
    if (!response.ok){
        throw new Error("Ungültige Anfrage");
    }
    return response.json();
})
    .then(data => {
        console.log(data)
    })
    .catch(error => {
        console.error(error);
    });
