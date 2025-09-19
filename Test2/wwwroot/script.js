document.addEventListener("DOMContentLoaded", () => {
    fetch("/api/invoice")
        .then(resp => resp.json())
        .then(data => {
            const container = document.getElementById("invoice");
            if (data.items && data.items.length > 0) {
                const ul = document.createElement("ul");
                data.items.forEach(item => {
                    const li = document.createElement("li");
                    li.textContent = `${item.name} - $${item.price}`;
                    ul.appendChild(li);
                });
                container.appendChild(ul);
            } else {
                container.textContent = "No invoice items found.";
            }
        })
        .catch(err => {
            console.error("Error fetching invoice:", err);
            document.getElementById("invoice").textContent = "Error loading invoice.";
        });
});
