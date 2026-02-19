

require("dotenv").config();

async function login(page) {
  await page.goto(process.env.LOGIN_URL, {
    waitUntil: "networkidle2",
  });

  // Wait for email/username input using placeholder text
  await page.waitForSelector("input[placeholder*='email']", {
    visible: true,
  });

  // 🔹 Email / Username input
  const emailSelector = "input[placeholder*='email']";
  await page.click(emailSelector, { clickCount: 3 });
  await page.keyboard.press("Backspace");
  await page.type(emailSelector, process.env.USER, { delay: 100 });

  // 🔹 Password input
  const passwordSelector = "input[placeholder*='password']";
  await page.click(passwordSelector, { clickCount: 3 });
  await page.keyboard.press("Backspace");
  await page.type(passwordSelector, process.env.PASSWORD, { delay: 100 });

  // 🔹 Click "Sign In" button by text
  await page.waitForSelector("button", { visible: true });

  await Promise.all([
    page.evaluate(() => {
      const buttons = [...document.querySelectorAll("button")];
      const signInBtn = buttons.find(btn =>
        btn.innerText.trim().toLowerCase() === "sign in"
      );
      if (signInBtn) signInBtn.click();
    }),
    page.waitForNavigation({ waitUntil: "networkidle2" }),
  ]);

  console.log("Login attempt completed");
}

module.exports = login;





















// require("dotenv").config();

// async function login(page) {
//   // Open login page
//   await page.goto(process.env.LOGIN_URL, {
//     waitUntil: "networkidle2",
//   });

//   // 🔥 Click "Sign in with Email" (works for most sites)
//   await page.evaluate(() => {
//     const elements = [...document.querySelectorAll("*")];
//     const target = elements.find(el =>
//       el.innerText && el.innerText.includes("Sign in with Email")
//     );
//     if (target) target.click();
//   });

//   // ⏳ Wait for form to appear (compatible with old Puppeteer)
//   await new Promise(resolve => setTimeout(resolve, 3000));

//   // Wait for inputs
//   await page.waitForSelector("input", { visible: true });

//   const inputs = await page.$$("input");

//   // 🔹 Type email
//   await inputs[0].click({ clickCount: 3 });
//   await page.keyboard.press("Backspace");
//   await page.keyboard.type(process.env.USER, { delay: 100 });

//   // 🔹 Type password
//   await inputs[1].click({ clickCount: 3 });
//   await page.keyboard.press("Backspace");
//   await page.keyboard.type(process.env.PASSWORD, { delay: 100 });

//   // 🔹 Submit form
//   await Promise.all([
//     page.click("button[type='submit']"),
//     page.waitForNavigation({ waitUntil: "networkidle2" }),
//   ]);

//   console.log("✅ Login attempt completed");
// }

// module.exports = login;




// require("dotenv").config();

// async function login(page) {
//   await page.goto(process.env.LOGIN_URL, {
//     waitUntil: "networkidle2",
//   });

//   // Click "Sign in with Email"
//   await page.waitForSelector("text/Sign in with Email");
//   await page.click("text/Sign in with Email");

//   // Wait for inputs
//   await page.waitForSelector("input", { visible: true });

//   const inputs = await page.$$("input");

//   // 🔥 Email field
//   await inputs[0].click({ clickCount: 3 });
//   await page.keyboard.press("Backspace");
//   await page.keyboard.type(process.env.USER, { delay: 120 });

//   // 🔥 Password field
//   await inputs[1].click({ clickCount: 3 });
//   await page.keyboard.press("Backspace");
//   await page.keyboard.type(process.env.PASSWORD, { delay: 120 });

//   // Submit form
//   await Promise.all([
//     page.click("button[type='submit']"),
//     page.waitForNavigation({ waitUntil: "networkidle2" }),
//   ]);

//   console.log("✅ Login attempt completed");
// }

// module.exports = login;





// require("dotenv").config();

// async function login(page) {
//   await page.goto(process.env.LOGIN_URL, {
//     waitUntil: "networkidle2",
//   });

//   // Click email login
//   await page.waitForSelector("text/Sign in with Email");
//   await page.click("text/Sign in with Email");

//   // Wait for iframe (login form)
//   await page.waitForSelector("iframe");

//   const frameHandle = await page.$("iframe");
//   const frame = await frameHandle.contentFrame();

//   // Wait for inputs inside iframe
//   await frame.waitForSelector("input", { visible: true });

//   const inputs = await frame.$$("input");

//   await inputs[0].click({ clickCount: 3 });
//   await page.keyboard.type(process.env.USER, { delay: 100 });

//   await inputs[1].click({ clickCount: 3 });
//   await page.keyboard.type(process.env.PASSWORD, { delay: 100 });

//   console.log("Typing done");
// }

// module.exports = login;



// require("dotenv").config();

// async function login(page) {
//   // 1️⃣ Open Kaggle login page
//   await page.goto(process.env.LOGIN_URL, {
//     waitUntil: "networkidle2",
//   });

//   // 2️⃣ Click "Sign in with Email"
//   await page.waitForSelector("button");

//   await page.evaluate(() => {
//     const buttons = [...document.querySelectorAll("button")];
//     const emailBtn = buttons.find(btn =>
//       btn.innerText.includes("Sign in with Email")
//     );
//     if (emailBtn) emailBtn.click();
//   });

//   // ➍ Wait for email/password page to load
//   await page.waitForSelector("input[type='text']", { visible: true });

//   const inputs = await page.$$("input");

//   // 4️⃣ Type email
//   await inputs[0].click({ clickCount: 3 });
//   await page.keyboard.press("Backspace");
//   await page.keyboard.type(process.env.USER, { delay: 120 });

//   // 5️⃣ Type password
//   await inputs[1].click({ clickCount: 3 });
//   await page.keyboard.press("Backspace");
//   await page.keyboard.type(process.env.PASSWORD, { delay: 120 });

//   // 6️⃣ Submit login
//   await Promise.all([
//     page.click("button[type='submit']"),
//     page.waitForNavigation({ waitUntil: "networkidle2" }),
//   ]);

//   console.log("✅ Kaggle login successful");
// }

// module.exports = login;




// require("dotenv").config();

// async function login(page) {
//   await page.goto(process.env.LOGIN_URL, {
//     waitUntil: "networkidle2",
//   });

//   // ✅ STEP 1 — Accept cookies (VERY IMPORTANT)
//   try {
//     await page.waitForSelector("button", { timeout: 5000 });

//     await page.evaluate(() => {
//       const buttons = [...document.querySelectorAll("button")];
//       const okBtn = buttons.find(btn =>
//         btn.innerText.includes("OK, Got it")
//       );
//       if (okBtn) okBtn.click();
//     });
//   } catch {
//     console.log("Cookie popup not found");
//   }

//   // ⏳ Small wait
//   await new Promise(r => setTimeout(r, 2000));

//   // ✅ STEP 2 — Click "Sign in with Email"
//   await page.evaluate(() => {
//     const buttons = [...document.querySelectorAll("button")];
//     const emailBtn = buttons.find(btn =>
//       btn.innerText.includes("Sign in with Email")
//     );
//     if (emailBtn) emailBtn.click();
//   });

//   // ✅ STEP 3 — Wait for login form
//   await page.waitForSelector("input[type='text']", { visible: true });

//   const inputs = await page.$$("input");

//   // Email
//   await inputs[0].click({ clickCount: 3 });
//   await page.keyboard.type(process.env.USER, { delay: 120 });

//   // Password
//   await inputs[1].click({ clickCount: 3 });
//   await page.keyboard.type(process.env.PASSWORD, { delay: 120 });

//   // Submit
//   await Promise.all([
//     page.click("button[type='submit']"),
//     page.waitForNavigation({ waitUntil: "networkidle2" }),
//   ]);

//   console.log("✅ Kaggle login successful");
// }

// module.exports = login;












// require("dotenv").config();

// async function login(page) {
//   // 1️⃣ Open Kaggle login page
//   await page.goto(process.env.LOGIN_URL, {
//     waitUntil: "networkidle2",
//   });

//   // 2️⃣ Remove cookie banner if present
//   await page.evaluate(() => {
//     const elements = [...document.querySelectorAll("*")];
//     const cookie = elements.find(el =>
//       el.innerText && el.innerText.includes("Kaggle uses cookies")
//     );
//     if (cookie) cookie.remove();
//   });

//   // 3️⃣ ⭐ CLICK "Sign in with Email"
//   await page.evaluate(() => {
//     const buttons = [...document.querySelectorAll("button")];
//     const emailBtn = buttons.find(btn =>
//       btn.innerText.includes("Sign in with Email")
//     );
//     if (emailBtn) emailBtn.click();
//   });

//   // 4️⃣ Wait for email/password form page
//   await page.waitForSelector("input[type='text']", { visible: true });

//   const inputs = await page.$$("input");

//   // 5️⃣ Type Email
//   await inputs[0].click({ clickCount: 3 });
//   await page.keyboard.type(process.env.USER, { delay: 1000 });

//   // 6️⃣ Type Password
//   await inputs[1].click({ clickCount: 3 });
//   await page.keyboard.type(process.env.PASSWORD, { delay: 1000 });

//   // 7️⃣ Submit Login
//   await Promise.all([
//     page.click("button[type='submit']"),
//     page.waitForNavigation({ waitUntil: "networkidle2" }),
//   ]);

//   console.log("✅ Kaggle login successful");
// }

// module.exports = login;
