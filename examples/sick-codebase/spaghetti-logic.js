// 🚨 INTENTIONALLY BAD CODE — For RepoMedic Demo Only 🚨
// This file contains code quality anti-patterns for the agent to diagnose.

// 🟠 HIGH: God function — does way too many things
function processOrder(data) {
  // 🟡 MEDIUM: Magic numbers everywhere
  if (data.type == 1) {
    var total = 0;
    var discount = 0;
    // 🟢 LOW: Single-letter variable names
    for (var i = 0; i < data.items.length; i++) {
      var p = data.items[i].price;
      var q = data.items[i].quantity;
      var t = p * q;
      total += t;

      // 🟡 MEDIUM: Deeply nested conditionals
      if (data.items[i].category == "electronics") {
        if (data.customer.membership == "gold") {
          if (data.items[i].price > 100) {
            if (data.season == "holiday") {
              discount += t * 0.25;
            } else {
              discount += t * 0.15;
            }
          } else {
            if (data.season == "holiday") {
              discount += t * 0.1;
            } else {
              discount += t * 0.05;
            }
          }
        } else if (data.customer.membership == "silver") {
          if (data.items[i].price > 100) {
            discount += t * 0.1;
          } else {
            discount += t * 0.03;
          }
        }
      } else if (data.items[i].category == "clothing") {
        if (data.customer.membership == "gold") {
          discount += t * 0.2;
        } else if (data.customer.membership == "silver") {
          discount += t * 0.1;
        } else {
          discount += t * 0.05;
        }
      }
    }

    // 🟡 MEDIUM: Business logic mixed with presentation
    var html = "<div class='order-summary'>";
    html += "<h2>Order Summary</h2>";
    html += "<p>Subtotal: $" + total.toFixed(2) + "</p>";
    html += "<p>Discount: -$" + discount.toFixed(2) + "</p>";

    // 🟡 MEDIUM: More magic numbers
    var tax = (total - discount) * 0.0825;
    var shipping = total > 50 ? 0 : 9.99;
    var finalTotal = total - discount + tax + shipping;

    html += "<p>Tax: $" + tax.toFixed(2) + "</p>";
    html += "<p>Shipping: $" + shipping.toFixed(2) + "</p>";
    html += "<p>Total: $" + finalTotal.toFixed(2) + "</p>";
    html += "</div>";

    // 🟠 HIGH: Callback hell
    validateInventory(data.items, function (err, valid) {
      if (err) {
        // 🟠 HIGH: Empty catch / swallowed error
        try {
          logError(err);
        } catch (e) {}
        return;
      }
      if (valid) {
        chargePayment(data.payment, finalTotal, function (err, receipt) {
          if (err) {
            console.log("payment failed");
            return;
          }
          updateInventory(data.items, function (err) {
            if (err) {
              // 🟠 HIGH: Payment charged but inventory not updated — no rollback!
              console.log("inventory update failed but payment went through");
              return;
            }
            sendConfirmationEmail(data.customer.email, receipt, function (err) {
              if (err) {
                console.log("email failed");
              }
              updateAnalytics(data, receipt, function (err) {
                if (err) {
                  console.log("analytics failed");
                }
                // 🟡 MEDIUM: No return value or callback for the caller
                console.log("order processed");
              });
            });
          });
        });
      }
    });

    return html;
  } else if (data.type == 2) {
    // 🟡 MEDIUM: Copy-paste of similar logic (DRY violation)
    var total2 = 0;
    for (var j = 0; j < data.items.length; j++) {
      total2 += data.items[j].price * data.items[j].quantity;
    }
    // TODO: implement subscription orders properly
    // FIXME: this is a temporary hack
    // HACK: duplicating logic from above until we refactor
    return "<p>Subscription total: $" + total2.toFixed(2) + "</p>";
  } else if (data.type == 3) {
    // XXX: gift cards not implemented yet
    return "<p>Gift card processing coming soon</p>";
  }
}

// 🟠 HIGH: Mutable global state
var orderCounter = 0;
var lastOrder = null;
var config = { debug: true, maxRetries: 3 };

// 🟡 MEDIUM: Dead code — this function is never called
function deprecatedOrderProcess(items) {
  var sum = 0;
  for (var i = 0; i < items.length; i++) {
    sum += items[i].price;
  }
  return sum;
}

// 🟢 LOW: Inconsistent with rest of codebase (using modern syntax here)
const calculateShipping = (weight, destination) => {
  // 🟡 MEDIUM: Magic numbers
  if (weight < 1) return 4.99;
  if (weight < 5) return 9.99;
  if (weight < 20) return 14.99;
  if (weight < 50) return 24.99;
  return 49.99;
};

module.exports = { processOrder, calculateShipping };
