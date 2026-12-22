//Create a login simulation using Promises to validate user credentials.
function runLoginSimulation() {
  function loginUser(username, password) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === "Vamsi" && password === 12345) {
          resolve({ userId: 503, username: "Vamsi" });
        } else {
          reject("Invalid username or password");
        }
      }, 1000);
    });
  }

  function userProfile(user) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        console.log(`Fetching profile for ${user.username}`);
        if (user.userId) {
          resolve({ ...user, role: "Admin", theme: "Dark" });
        } else {
          reject("User Profile not Found");
        }
      }, 1000);
    });
  }

  function dashboard(profile) {
    return new Promise((resolve) => {
      console.log(`Applying Profile Theme of ${profile.theme}`);
      setTimeout(() => {
        resolve(`Welcome back, ${profile.username} (${profile.role} Access)`);
      }, 1000);
    });
  }

  // IMPORTANT: 'return' the promise chain so we know when the whole thing finishes!
  return loginUser("Vamsi", 12345)
    .then((user) => userProfile(user))
    .then((profile) => dashboard(profile))
    .then((message) => {
      console.log("Success:", message);
    })
    .catch((error) => {
      console.error("Login Failed:", error);
    })
    .finally(() => {
      console.log("Login Process Complete\n");
    });
}

//Write a program to simulate order placement, payment processing, and delivery confirmation using Promise chaining.
function runOrderSimulation() {
  function placeOrder(item, qty, ppi) {
    return new Promise((resolve, reject) => {
      console.log(`Placing order for ${qty} x ${item}`);
      setTimeout(() => {
        if (qty > 0) {
          resolve({
            orderId: "ORD-503",
            item: item,
            quantity: qty,
            totalAmount: ppi * qty,
            status: "Order Placed"
          });
        } else {
          reject("Order Failed: Quantity must be at least 1");
        }
      }, 2000);
    });
  }

  function processPayment(orderDetails, walletBalance) {
    return new Promise((resolve, reject) => {
      console.log(`Fetching orderDetails of ₹${orderDetails.totalAmount} for ${orderDetails.orderId}`);
      setTimeout(() => {
        if (walletBalance >= orderDetails.totalAmount) {
          resolve({
            ...orderDetails,
            paymentId: "PAY-440",
            status: "Paid" // Tip: kept lowercase 'status' to overwrite 'Order Placed' cleanly
          });
        } else {
          reject(`Payment Failed: Insufficient balance (need ₹${orderDetails.totalAmount}, have ₹${walletBalance})`);
        }
      }, 2000);
    });
  }

  function confirmDelivery(paidOrder) {
    return new Promise((resolve) => {
      console.log(`Dispatching ${paidOrder.item} (Payment ID: ${paidOrder.paymentId})`);
      setTimeout(() => {
        resolve({
          ...paidOrder,
          status: "Delivered",
          deliveryMessage: `Order ${paidOrder.orderId} (${paidOrder.quantity} x ${paidOrder.item}) has been delivered`
        });
      }, 2000);
    });
  }

  const walletBalance = 3000;
  return placeOrder("Wireless Headphones", 2, 1200)
    .then((order) => processPayment(order, walletBalance))
    .then((paidOrder) => confirmDelivery(paidOrder))
    .then((finalReceipt) => {
      console.log("Success:", finalReceipt.deliveryMessage);
      console.log("Final Receipt:", finalReceipt);
    })
    .catch((error) => {
      console.error("Transaction Error:", error);
    })
    .finally(() => {
      console.log("Order Session Closed");
    });
}


//Create a program to demonstrate error handling in a Promise chain.
function errHandling() {
  console.log("\nCreating a program to demonstrate error handling in a Promise chain.");
  
  function step1() {
    return Promise.resolve("Step 1 done");
  }

  function step2() {
    return Promise.reject("Something went wrong in Step 2!");
  }

  function step3() {
    return Promise.resolve("Step 3 done");
  }

  return step1()
    .then((res) => {
      console.log(res);
      return step2();
    })
    .then((res) => {
      console.log(res);
      return step3();
    })
    .catch((error) => {
      console.error("Caught:", error);
    });
}

// --- RUN THEM ONE AFTER ANOTHER ---
runLoginSimulation()
  .then(() => {
    return runOrderSimulation();
  })
  .then(() => {
    return errHandling();
  });
console.log("\n");

  //Write a program to execute multiple Promises using Promise.all().
  console.log("Write a program to execute multiple Promises using Promise.all()");
  function getProfile() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ name: "Vamsi", role: "Admin" }), 3000);
  });
}
function getPosts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["Post 1", "Post 2"]), 3000);
  });
}
function getNotifications() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(5), 3000);
  });
}
console.log("Loading dashboard...");
Promise.all([getProfile(), getPosts(), getNotifications()])
  .then(([profile, posts, notifications]) => {
    console.log("Profile:", profile);
    console.log("Posts:", posts);
    console.log("Unread Notifications:", notifications);
  })
  .catch((error) => {
    console.error("Failed to load dashboard:", error);
  });
console.log("\n");
  //Create a program using Promise.allSettled() to handle both successful and failed Promises.
  console.log("Create a program using Promise.allSettled() to handle both successful and failed Promises.");
  function fetchProfile() {
  return Promise.resolve({ name: "Vamsi", role: "Admin" });
}
function fetchWeather() {
  // Simulating a failed API call
  return Promise.reject("Weather service offline");
}
function fetchNotifications() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(3), 1000);
  });
}
Promise.allSettled([fetchProfile(), fetchWeather(), fetchNotifications()])
  .then((results) => {
    results.forEach((result, index) => {
      if (result.status === "fulfilled") {
        console.log(`Task ${index + 1} Succeeded:`, result.value);
      } else {
        console.error(`Task ${index + 1} Failed:`, result.reason);
      }
    });
  });
console.log("\n");

  //Write programs to demonstrate the differences between Promise.race() and Promise.any().
console.log("Write programs to demonstrate the differences between Promise.race() and Promise.any()");
console.log("Promise.race():");
const fastFail = new Promise((reject) => 
setTimeout(() => reject("Server 1 crashed!"), 500)
)
const slowSuccess = new Promise((resolve) => 
setTimeout(() => resolve("Data from Server 2"), 1500)
);
Promise.race([fastFail, slowSuccess])
  .then((result) => console.log("Race Winner:", result))
  .catch((error) => console.error("Race Error:", error)); 
console.log("\n");

console.log("Promise.any()");
const fastFail1 = new Promise((reject) => 
  setTimeout(() => reject("Server 1 crashed!"), 500)
);

const slowSuccess1 = new Promise((resolve) => 
  setTimeout(() => resolve("Data from Server 2"), 1500)
);

Promise.any([fastFail1, slowSuccess1])
  .then((result) => console.log("Any Winner:", result))
  .catch((error) => console.error("All failed:", error));
console.log("\n");

//Create a data retrieval simulation using multiple Promises.
console.log("Create a data retrieval simulation using multiple Promises");
function fetchUser(id) {
  return new Promise((resolve) => 
    setTimeout(() => resolve({ id, name: "Vamsi" }), 800)
  );
}

function fetchCart() {
  return new Promise((resolve) => 
    setTimeout(() => resolve(["Laptop", "Mouse"]), 1200)
  );
}

function fetchRecommendations() {
  return new Promise((reject) => 
    setTimeout(() => reject("Recommendation service down"), 600)
  );
}
console.log("Fetching page data...");
Promise.allSettled([fetchUser(503), fetchCart(), fetchRecommendations()])
  .then(([userRes, cartRes, recRes]) => {
    const pageData = {
      user: userRes.status === "fulfilled" ? userRes.value : "Guest",
      cart: cartRes.status === "fulfilled" ? cartRes.value : [],
      recommendations: recRes.status === "fulfilled" ? recRes.value : "Unavailable"
    };
    console.log("Final Page Data:", pageData);
  });
console.log("\n");  
//Convert a callback-based asynchronous operation into a Promise-based operation.
console.log("Convert a callback-based asynchronous operation into a Promise-based operation");
function fetchUserCallback(userId, callback) {
  setTimeout(() => {
    if (userId > 0) {
      callback(null, { id: userId, name: "Vamsi" });
    } else {
      callback("Invalid User ID", null);
    }
  }, 1000);
}

// Old way of calling it:
fetchUserCallback(503, (error, user) => {
  if (error) return console.error("Callback Error:", error);
  console.log("Callback User:", user);
});
function fetchUserPromise(userId) {
  return new Promise((resolve, reject) => {
    // Call the original callback function inside
    fetchUserCallback(userId, (error, user) => {
      if (error) {
        reject(error);
      } else {
        resolve(user);
      }
    });
  });
}
fetchUserPromise(503)
  .then((user) => console.log("Promise User:", user))
  .catch((error) => console.error("Promise Error:", error));

//Write a program to demonstrate error handling using try...catch.
console.log("demonstrate error handling using try...catch");
function fetchOrder(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (orderId === 503) {
        resolve({ id: 503, item: "Wireless Mouse", status: "Shipped" });
      } else {
        reject(new Error(`Order #${orderId} not found.`));
      }
    }, 1000);
  });
}
async function trackOrder(orderId) {
  try {
    console.log(`Searching for order #${orderId}...`);
    const order = await fetchOrder(orderId);
    console.log("Order Found:", order);
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    console.log("Search complete.\n");
  }
}
trackOrder(503);
setTimeout(() => trackOrder(999), 1500); 