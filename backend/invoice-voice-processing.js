const dotenv = require("dotenv");
dotenv.config();

const axios = require("axios");

async function fetchData() {
  try {
    const response = await axios.get(process.env.API_URL);

    const invoices = response.data.easy.dataset.invoices;

    // q1. count the total number of invoices
    console.log("total invoices:", invoices.length);

    // q2. extract all invoice ids using map()
    const listOfIds = invoices.map((invoice) => {
      return invoice.invoice_id;
    });
    console.log("list of ids:", listOfIds);

    // q3. get the first invoice details such as invoice id, client name and status
    const details = invoices[0];
    console.log("first invoice details:", {
      "invoice id": details.invoice_id,
      "client name": details.client_name,
      status: details.status,
    });

    // q4. find an invoice by id and print its client name using find()
    const invoiceById = invoices.find((invoice) => {
      return invoice.invoice_id === 605;
    });
    console.log("invoice by id:", invoiceById);

    // q5. filter all invoices where status is paid using filter()
    const paidInvoices = invoices.filter((invoice) => {
      return invoice.status === "paid";
    });
    console.log("paid invoices:", paidInvoices);

    // q6. calculate gross amount of every invoice and filter invoices where gross amount is greater than 3000
    const invoicesWithGrossAmount = invoices.map((invoice) => {
      const grossAmount = invoice.items.reduce((acc, curr) => {
        return acc + curr.price * curr.qty;
      }, 0);

      return {
        ...invoice,
        gross_amount: grossAmount,
      };
    });

    const filteredInvoices = invoicesWithGrossAmount.filter((invoice) => {
      return invoice.gross_amount > 3000;
    });

    const result = filteredInvoices.map((invoice) => {
      return {
        invoice_id: invoice.invoice_id,
        client_name: invoice.client_name,
        gross_amount: invoice.gross_amount,
      };
    });

    console.log("invoices filtered by gross amount:", result);

    // q7. calculate the total quantity of all items across all invoices using nested reduce()
    const totalQuantity = invoices.reduce((acc, invoice) => {
      const invoiceQuantity = invoice.items.reduce((sum, item) => {
        return sum + item.qty;
      }, 0);

      return acc + invoiceQuantity;
    }, 0);

    console.log("total quantity:", totalQuantity);
  } catch (err) {
    console.log("error while fetching invoices", err);
  }
}

fetchData();
