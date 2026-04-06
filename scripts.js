function displayLeads() {
    let list = document.getElementById("leadList");
    list.innerHTML = "";

    leads.forEach((lead, index) => {
        let li = document.createElement("li");

        // 👇 IKKADE ADD CHEYYALI
        li.style.border = "1px solid #ccc";
        li.style.padding = "10px";
        li.style.margin = "10px";
        li.style.background = "white";

        li.innerHTML = `
            ${lead.name} - ${lead.email} - ${lead.status}
            <br>
            <button onclick="updateStatus(${index})">Update</button>
            <button onclick="deleteLead(${index})">Delete</button>
        `;

        list.appendChild(li);
    });
}