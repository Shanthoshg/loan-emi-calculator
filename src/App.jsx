import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [months, setMonths] = useState("");

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Calculate EMI
  function calculateEMI() {
    let p = Number(amount);
    let r = Number(rate) / 12 / 100;
    let n = Number(months);

    if (amount === "" || rate === "" || months === "") {
      setError("Please fill all fields");
      setResult(null);
      return;
    }

    if (
      !Number.isFinite(p) ||
      p <= 0 ||
      !Number.isFinite(Number(rate)) ||
      Number(rate) < 0 ||
      !Number.isInteger(n) ||
      n <= 0
    ) {
      setError("Please enter valid values");
      setResult(null);
      return;
    }

    let emi;

    if (r === 0) {
      emi = p / n;
    } else {
      emi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    }

    let total = emi * n;
    let interest = total - p;

    // Prepare chart data
    let chartData = [
      { name: "Principal", value: p },
      { name: "Interest", value: interest },
    ];

    let barData = [
      { name: "Principal", amount: p },
      { name: "Interest", amount: interest },
      { name: "Total", amount: total },
    ];

    // Calculate remaining loan balance
    let balanceData = [];
    let balance = p;

    for (let i = 1; i <= n; i++) {
      let interestPart = balance * r;
      let principalPart = emi - interestPart;

      balance = Math.max(0, balance - principalPart);

      if (i % Math.max(1, Math.ceil(n / 12)) === 0 || i === n) {
        balanceData.push({
          month: i,
          balance: Math.round(balance),
        });
      }
    }

    setResult({
      emi,
      total,
      interest,
      principal: p,
      chartData,
      barData,
      balanceData,
    });

    setError("");
  }

  // Reset calculator
  function resetCalculator() {
    setAmount("");
    setRate("");
    setMonths("");
    setResult(null);
    setError("");
  }

  // Format Indian currency
  function money(value) {
    return (
      "₹" +
      Number(value).toLocaleString("en-IN", {
        maximumFractionDigits: 0,
      })
    );
  }

  const colors = ["#2563eb", "#f59e0b"];

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="header">
        <h2>Shaw</h2>
        <span>Loan EMI Dashboard</span>
      </header>

      <main className="main">
        <div className="welcome">
          <h1>Loan Overview</h1>
          <p>Calculate and manage your loan payments</p>
        </div>

        {/* Dashboard Cards */}
        <div className="cards">
          <div className="card blue">
            <p>Monthly EMI</p>
            <h2>{result ? money(result.emi) : "₹0"}</h2>
          </div>

          <div className="card green">
            <p>Principal Amount</p>
            <h2>{result ? money(result.principal) : "₹0"}</h2>
          </div>

          <div className="card orange">
            <p>Total Interest</p>
            <h2>{result ? money(result.interest) : "₹0"}</h2>
          </div>

          <div className="card purple">
            <p>Total Payment</p>
            <h2>{result ? money(result.total) : "₹0"}</h2>
          </div>
        </div>

        {/* Calculator */}
        <div className="calculator">
          <h2>EMI Calculator</h2>
          <p>Enter your loan details</p>

          <div className="form">
            <div>
              <label>Loan Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setResult(null);
                }}
              />
            </div>

            <div>
              <label>Interest Rate (%)</label>
              <input
                type="number"
                placeholder="Enter interest rate"
                value={rate}
                onChange={(e) => {
                  setRate(e.target.value);
                  setResult(null);
                }}
              />
            </div>

            <div>
              <label>Tenure (Months)</label>
              <input
                type="number"
                placeholder="Enter months"
                value={months}
                onChange={(e) => {
                  setMonths(e.target.value);
                  setResult(null);
                }}
              />
            </div>
          </div>

          {error && <p className="error">{error}</p>}

          <div className="buttons">
            <button onClick={calculateEMI}>Calculate EMI</button>

            <button className="reset" onClick={resetCalculator}>
              Reset
            </button>
          </div>
        </div>

        {/* Charts */}
        {result && (
          <>
            <div className="chart-section">
              <div className="chart-box">
                <h2>Principal vs Interest</h2>

                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={result.chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label
                    >
                      {result.chartData.map((entry, index) => (
                        <Cell key={entry.name} fill={colors[index]} />
                      ))}
                    </Pie>

                    <Tooltip formatter={(value) => money(value)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-box">
                <h2>Payment Comparison</h2>

                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={result.barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip formatter={(value) => money(value)} />

                    <Bar
                      dataKey="amount"
                      fill="#2563eb"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Loan Balance Chart */}
            <div className="chart-box balance-chart">
              <h2>Loan Balance Over Time</h2>

              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={result.balanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => money(value)} />

                  <Line
                    type="monotone"
                    dataKey="balance"
                    stroke="#16a34a"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Summary */}
            <div className="summary">
              <h2>Loan Summary</h2>

              <p>
                Loan Amount: <b>{money(result.principal)}</b>
              </p>
              <p>
                Monthly EMI: <b>{money(result.emi)}</b>
              </p>
              <p>
                Total Interest: <b>{money(result.interest)}</b>
              </p>
              <p>
                Total Payment: <b>{money(result.total)}</b>
              </p>
              <p>
                Loan Tenure: <b>{months} Months</b>
              </p>
            </div>
          </>
        )}

        <footer>
          <p>Shaw | Loan EMI Calculator</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
