// @ts-check
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test('DemoQA Bookstore Test', async ({ page }) => {
  // 1. Navigate to DemoQA
  await page.goto('https://demoqa.com/');

  // 2. Navigate to Book Store Application
  await page.getByText('Book Store Application').click();

  // 3. Go to Login
  await page.getByRole('link', { name: 'Login' }).click();

  // 4. Login with credentials
  await page.getByRole('textbox', { name: 'UserName' }).fill('charan16');
  await page.getByRole('textbox', { name: 'Password' }).fill('Charan@169');
  await page.getByRole('button', { name: 'Login' }).click();

  // 5. VALIDATE username and logout button
  await expect(page.getByText('charan16')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

  // 6. Click on Book Store button
  await page.getByRole('button', { name: 'Go To Book Store' }).click();

  // 7. Search for the book
  await page.getByRole('textbox', { name: 'Type to search' }).fill('Learning JavaScript Design Patterns');

  // 8. VALIDATE search result contains the book
  await expect(page.getByRole('link', { name: 'Learning JavaScript Design Patterns' })).toBeVisible();

  // 9. Click on book to get details
  await page.getByRole('link', { name: 'Learning JavaScript Design Patterns' }).click();

  // 10. Extract and PRINT Title, Author, Publisher to file
  const title = await page.locator('#title-wrapper #userName-value').textContent();
  const author = await page.locator('#author-wrapper #userName-value').textContent();
  const publisher = await page.locator('#publisher-wrapper #userName-value').textContent();

  // Print to console
  console.log('Title:', title);
  console.log('Author:', author);
  console.log('Publisher:', publisher);

  // Save to file
  const output = `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`;
  const outputDir = path.join(__dirname, '..', 'output');
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, 'book-details.txt'), output);

  // 11. Go back and Logout
  await page.getByRole('button', { name: 'Back To Book Store' }).click();
  await page.getByRole('button', { name: 'Log out' }).click();
});
