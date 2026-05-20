# BookStore Playwright UI Automation Task

Automated UI testing for DemoQA BookStore Application using Playwright.

## Project Overview

This project automates the following workflow:
1. Navigate to https://demoqa.com/
2. Access Book Store Application
3. Login with user credentials
4. Validate username and logout button
5. Search for "Learning JavaScript Design Patterns"
6. Validate search results
7. Extract book details (Title, Author, Publisher)
8. Save details to file
9. Logout

## Prerequisites

- Node.js (v18 or higher)
- npm (v10 or higher)

## Installation

```bash
npm install
```

## Running Tests

### Headless Mode (default)
```bash
npm test
```

### Headed Mode (visible browser)
```bash
npm run test:headed
```

### Debug Mode
```bash
npm run test:debug
```

### UI Mode
```bash
npm run test:ui
```

## Output

Book details are saved to `output/book-details.txt` after each test run.

## Test Results

The automation successfully extracts:
- **Title:** Learning JavaScript Design Patterns
- **Author:** Addy Osmani
- **Publisher:** O'Reilly Media

## Project Structure

```
├── tests/
│   └── bookstore.spec.js       # Main test file
├── output/
│   └── book-details.txt        # Extracted book details
├── playwright.config.js        # Playwright configuration
├── package.json               # Project dependencies
└── README.md                  # This file
```

## Author

Charan Tej (d.charantej169@gmail.com)

## License

ISC
