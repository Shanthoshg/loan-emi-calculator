# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Loan EMI Calculator Dashboard

## About the Project

A simple and responsive Loan EMI Calculator Dashboard
built using React.js.

This application helps users calculate their monthly
loan EMI, total interest and total payment.

## Features

- Calculate monthly loan EMI
- Calculate total interest
- Calculate total payment
- Input validation
- Principal vs Interest Pie Chart
- Payment Comparison Bar Chart
- Loan Balance Line Chart
- Reset functionality
- Responsive design

## Technologies Used

- React.js
- JavaScript
- HTML
- CSS
- Recharts
- Vite

## EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal Loan Amount
- R = Monthly Interest Rate
- N = Number of Monthly Installments

For zero interest:

EMI = P / N

## Installation

1. Clone this repository.
2. Open the project folder.
3. Run npm install.
4. Run npm install recharts.
5. Run npm run dev.
6. Open the local URL in your browser.

## Author

Created as a sample React project.
