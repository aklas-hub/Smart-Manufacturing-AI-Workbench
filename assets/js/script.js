// =========================================
// Smart Manufacturing AI Workbench
// Enterprise Demo Script
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    initializeCounters();
    initializeDashboard();
    initializeDocumentButtons();

});

// =========================================
// Animated KPI Counters
// =========================================

function initializeCounters() {

    const counters = document.querySelectorAll(".dashboard-card h2, .dashboard-card h3");

    counters.forEach(counter => {

        const text = counter.innerText;

        const match = text.match(/[\d.]+/);

        if (!match) return;

        const target = parseFloat(match[0]);

        let current = 0;

        const increment = target / 40;

        const prefix = text.substring(0, text.indexOf(match[0]));
        const suffix = text.substring(text.indexOf(match[0]) + match[0].length);

        const timer = setInterval(() => {

            current += increment;

            if (current >= target) {

                current = target;
                clearInterval(timer);

            }

            let value;

            if (target > 1000) {

                value = current.toFixed(1);

            } else if (target % 1 !== 0) {

                value = current.toFixed(1);

            } else {

                value = Math.floor(current);

            }

            counter.innerHTML = prefix + value + suffix;

        }, 25);

    });

}

// =========================================
// Dashboard Behaviour
// =========================================

function initializeDashboard() {

    const statusBadge = document.querySelector(".badge.bg-success");

    const messages = [

        "Operational Status : Active",
        "Monitoring AI Models",
        "Evaluating Manufacturing KPIs",
        "Process Optimization Running",
        "Global Deployment Ready"

    ];

    let index = 0;

    setInterval(() => {

        index++;

        if (index >= messages.length)
            index = 0;

        statusBadge.innerText = messages[index];

    }, 3500);

}

// =========================================
// Documentation Buttons
// =========================================

function initializeDocumentButtons() {

    const buttons = document.querySelectorAll(".btn-outline-primary");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            showNotification(button.innerText);

        });

    });

}

// =========================================
// Notification
// =========================================

function showNotification(documentName) {

    const oldToast = document.getElementById("enterpriseToast");

    if (oldToast)
        oldToast.remove();

    const toast = document.createElement("div");

    toast.id = "enterpriseToast";

    toast.innerHTML = `
        <strong>${documentName}</strong><br>
        Enterprise document available in /docs folder.
    `;

    toast.style.position = "fixed";
    toast.style.right = "25px";
    toast.style.bottom = "25px";
    toast.style.background = "#1f2d48";
    toast.style.border = "1px solid #4da3ff";
    toast.style.color = "white";
    toast.style.padding = "15px 18px";
    toast.style.borderRadius = "12px";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.35)";
    toast.style.zIndex = "9999";
    toast.style.opacity = "0";
    toast.style.transition = "0.3s";

    document.body.appendChild(toast);

    requestAnimationFrame(() => {

        toast.style.opacity = "1";

    });

    setTimeout(() => {

        toast.style.opacity = "0";

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2500);

}

// =========================================
// Console Banner
// =========================================

console.log(`
====================================================
 Smart Manufacturing AI Workbench
 Industry 4.0 Portfolio Demonstration

 Designed for:
 • Business Intelligence
 • Smart Manufacturing
 • AI Opportunity Assessment
 • Semiconductor Operations
 • Enterprise Project Delivery
====================================================
`);