# Expense Calculator

This project is a responsive Node.js application designed to calculate shared meal expenses. It works seamlessly on both desktop and mobile devices.

## Features

- User registration and authentication
- Create, update, and retrieve expenses
- Responsive design for mobile and desktop
- Dynamic user interface updates

## File Structure

```
expense-calculator
├── src
│   ├── controllers
│   │   ├── expense.controller.js
│   │   └── user.controller.js
│   ├── models
│   │   ├── expense.model.js
│   │   └── user.model.js
│   ├── public
│   │   ├── css
│   │   │   └── styles.css
│   │   └── js
│   │       └── main.js
│   ├── routes
│   │   ├── expense.routes.js
│   │   └── user.routes.js
│   ├── views
│   │   ├── expense.ejs
│   │   └── index.ejs
│   └── app.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd expense-calculator
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Usage

To start the application, run:
```
npm start
```
Visit `http://localhost:3000` in your browser to access the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.