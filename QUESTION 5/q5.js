// User-defined function to generate the bill
function generateBill() {
    // Variable to store total amount
    let total = 0;
    // String to store product details
    let billDetails = "";
    // Process three products using iteration
    for (let i = 1; i <= 3; i++) {
        // Read product name
        let name =
            document.getElementById("name" + i).value;
        // Convert quantity into number
        let quantity =
            Number(
                document.getElementById("qty" + i).value
            );
        // Convert price into number
        let price =
            Number(
                document.getElementById("price" + i).value
            );
        // Calculate amount for the product
        let amount = quantity * price;
        // Add product amount to total
        total = total + amount;
        // Add product information to bill
        billDetails +=
            name +
            " : ₹" +
            amount.toFixed(2) +
            "<br>";
    }
    // Initially discount is zero
    let discount = 0;
    // Apply 10% discount if total exceeds ₹2000
    if (total > 2000) {
        discount = total * 0.10;
    }
    // Calculate final payable amount
    let finalAmount = total - discount;
    // Display complete bill
    document.getElementById("bill").innerHTML =
        "<h2>Bill Details</h2>" +
        billDetails +
        "<hr>" +
        "<strong>Total:</strong> ₹" +
        total.toFixed(2) +
        "<br>" +
        "<strong>Discount:</strong> ₹" +
        discount.toFixed(2) +
        "<br>" +
        "<strong>Final Payable Amount:</strong> ₹" +
        finalAmount.toFixed(2);
}
// Handle form submission
document.getElementById("billForm").addEventListener(
    "submit",
    function(event) {
        // Prevent page refresh
        event.preventDefault();
        // Call billing function
        generateBill();
    }
);