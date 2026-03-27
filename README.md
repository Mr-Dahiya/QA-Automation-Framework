# 🚀 QA Automation Framework (Playwright)

## 📌 Overview

This project demonstrates a complete QA automation framework built using Playwright. It covers:

* ✅ UI Automation Testing
* ✅ API Automation Testing
* ✅ Simulated API + UI Integration Testing
* ✅ Cross-browser execution
* ✅ HTML reporting
* ✅ CI/CD integration using GitHub Actions

The project is designed to showcase real-world QA skills for internship and entry-level roles.

---

## 🛠️ Tech Stack

* JavaScript
* Playwright (UI + API Automation)
* Node.js
* GitHub Actions (CI/CD)

---

## 📂 Project Structure

```
qa-project/
│
├── tests/
│   ├── ui/
│   │   └── login.spec.js
│   │
│   ├── api/
│   │   └── userApi.spec.js
│   │
│   └── integration/
│       └── api-ui.spec.js
│
├── utils/
│   └── testData.js
│
├── playwright.config.js
├── package.json
└── README.md
```

---

## 🧪 Test Coverage

### 🔹 UI Testing

* Valid Login
* Invalid Login
* Empty Field Validation

Tested on:

* Chromium
* Firefox
* WebKit

---

### 🔹 API Testing

Using public API: https://jsonplaceholder.typicode.com

* GET Users
* POST Create User
* PUT Update User
* DELETE User

Validations include:

* Status codes
* Response body
* Data integrity

---

### 🔹 Integration Testing (Simulated)

* API request execution
* Followed by UI login flow

Note:
This is a simulated integration since the API and UI belong to different systems. It demonstrates understanding of end-to-end testing concepts.

---

## ▶️ How to Run the Project

### 1️⃣ Install dependencies

```
npm install
```

### 2️⃣ Install Playwright browsers

```
npx playwright install
```

### 3️⃣ Run all tests

```
npx playwright test
```

### 4️⃣ View test report

```
npx playwright show-report
```

---

## 📊 Test Reports

* HTML reports are generated after execution
* Includes pass/fail status, execution time, and browser-wise results

---

## 🔄 CI/CD Integration

This project uses GitHub Actions to:

* Automatically run tests on code push
* Ensure continuous testing

Workflow file:

```
.github/workflows/playwright.yml
```

---

## 🧠 Key Learnings

* UI automation using Playwright
* API testing using Playwright request fixture
* Cross-browser testing
* Test structuring and modularization
* CI/CD integration

---

## 💼 Resume Highlight

Developed an end-to-end QA automation framework using Playwright, covering UI testing, API automation, and simulated integration workflows with cross-browser execution and CI/CD support.

---

## 👨‍💻 Author

Aryan Dahiya
