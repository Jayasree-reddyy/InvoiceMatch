const invoices = [

    {
        id: "INV001",
        vendor: "Siemens Industrial Supplies",
        amount: 39720,

        poQty: 40,
        grQty: 40,
        invQty: 44,

        poPrice: 620,
        invPrice: 620
    },

    {
        id: "INV002",
        vendor: "Nordic Packaging Solutions",
        amount: 12960,

        poQty: 100,
        grQty: 100,
        invQty: 100,

        poPrice: 120,
        invPrice: 120
    },

    {
        id: "INV003",
        vendor: "Apex Fasteners",
        amount: 7011,

        poQty: 50,
        grQty: 45,
        invQty: 50,

        poPrice: 100,
        invPrice: 100
    }

];


// CHECK MATCHING

function checkMismatch(invoice) {

    let quantityMismatch =
        invoice.poQty !== invoice.grQty ||
        invoice.grQty !== invoice.invQty;

    let priceMismatch =
        invoice.poPrice !== invoice.invPrice;


    if (quantityMismatch && priceMismatch) {
        return "Quantity + Price Mismatch";
    }

    if (quantityMismatch) {
        return "Quantity Mismatch";
    }

    if (priceMismatch) {
        return "Price Mismatch";
    }

    return "Matched";
}


// DISPLAY INVOICES

function displayInvoices() {

    const table = document.getElementById("invoiceTable");

    table.innerHTML = "";


    invoices.forEach(invoice => {

        const status = checkMismatch(invoice);

        const row = `
            <tr>

                <td>${invoice.id}</td>

                <td>${invoice.vendor}</td>

                <td>€${invoice.amount}</td>

                <td>${status}</td>

                <td>
                    <button onclick="showDetails('${invoice.id}')">
                        View
                    </button>
                </td>

            </tr>
        `;

        table.innerHTML += row;

    });

}


// SHOW DETAILS

function showDetails(id) {

    const invoice =
        invoices.find(item => item.id === id);

    const status =
        checkMismatch(invoice);


    let recommendation;

    if (status === "Matched") {

        recommendation = "Approve";

    } else {

        recommendation = "Hold for Verification";

    }


    document.getElementById("details").innerHTML = `

        <div class="details">

            <h2>${invoice.id}</h2>

            <p>
                <b>Vendor:</b>
                ${invoice.vendor}
            </p>

            <p>
                <b>Amount:</b>
                €${invoice.amount}
            </p>


            <h3>Three-Way Match</h3>

            <p>
                PO Quantity:
                ${invoice.poQty}
            </p>

            <p>
                GR Quantity:
                ${invoice.grQty}
            </p>

            <p>
                Invoice Quantity:
                ${invoice.invQty}
            </p>

            <p>
                PO Price:
                €${invoice.poPrice}
            </p>

            <p>
                Invoice Price:
                €${invoice.invPrice}
            </p>


            <h3>Result</h3>

            <p>
                ${status}
            </p>


            <h3>AI Recommendation</h3>

            <p>
                ${recommendation}
            </p>


            <button onclick="approveInvoice('${invoice.id}')">
                Approve & Post
            </button>

            <button onclick="holdInvoice('${invoice.id}')">
                Hold for Verification
            </button>

        </div>

    `;

}


// BUTTON ACTIONS

function approveInvoice(id) {

    alert(
        "Invoice " + id +
        " approved for posting."
    );

}


function holdInvoice(id) {

    alert(
        "Invoice " + id +
        " placed on hold."
    );

}


// KPI CALCULATION

function calculateKPIs() {

    const total = invoices.length;


    const matched =
        invoices.filter(
            invoice =>
            checkMismatch(invoice) === "Matched"
        ).length;


    const mismatched =
        total - matched;


    const rate =
        Math.round(
            (mismatched / total) * 100
        );


    document.getElementById("total").innerText =
        total;

    document.getElementById("matched").innerText =
        matched;

    document.getElementById("mismatched").innerText =
        mismatched;

    document.getElementById("rate").innerText =
        rate + "%";

}


// START APP

displayInvoices();

calculateKPIs();