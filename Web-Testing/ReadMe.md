# Part 1: Web Application Testing

## 1. Overview
This section covers automated web application testing for an end-to-end e-commerce purchase flow on **Demoblaze** using AI-assisted automation tools.  
The objective is to verify that a user can browse products, add an item to the cart, complete checkout, and receive an order confirmation successfully.

**Application Under Test:**  
https://www.demoblaze.com

---

## 2. Test Scenario
Automate a complete purchase flow starting from product selection until order confirmation, including capturing the generated Order ID.

---

## 3. Test Flow
The automated test performs the following steps:

1. Navigate to the Demoblaze homepage  
2. Select a product from any category  
3. Open the product detail page  
4. Add the product to the cart  
5. Navigate to the Cart page  
6. Verify the selected product appears correctly in the cart  
7. Proceed to checkout  
8. Fill in purchase information  
9. Submit the order  
10. Verify the order confirmation modal appears  
11. Capture and document the Order ID  

---

## 4. Tools & Technology Used
- **Automation Framework:** Playwright  
- **Programming Language:** JavaScript  
- **Test Runner:** Playwright Test  
- **Browser:** Chromium  

---

## 5. AI Tools Usage
AI tools were used to accelerate the automation process by:

- Generating initial test script structure  
- Suggesting reliable element locators  
- Improving assertion logic  
- Assisting in handling alerts and dynamic UI elements  

**Example Usage:**
- AI suggested appropriate waiting strategies to handle asynchronous page behavior.
- AI helped refine assertions to ensure the order confirmation modal was fully visible before extracting the Order ID.

---

## 6. Test Result
✅ **Test execution completed successfully**

- Product added to cart correctly  
- Checkout completed without issues  
- Order confirmation modal displayed  
- Order ID successfully captured  

---

## 7. Evidence of Execution
- Screenshot or video recording of successful checkout  
- Screenshot showing order confirmation modal with Order ID  

*(Provided separately as test evidence)*

---

## 8. Challenges Encountered
- Handling browser alerts after adding product to cart  
- Managing dynamic content loading on cart and checkout pages  
- Extracting dynamic Order ID from confirmation modal  

These issues were resolved using proper waits, alert handling, and text validation techniques.

---

## 9. Conclusion
The automated test validates the critical purchase flow of the Demoblaze web application.  
AI-assisted automation helped improve development speed, test stability, and overall test readability.
