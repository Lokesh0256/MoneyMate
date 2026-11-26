
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import "./Charts.css";

function Charts({ monthlyData, expenseChartData, chartColors }) {
  return (
    <section className="charts-grid">
      <article className="panel chart-panel">
        <div className="panel-heading">
          <div>
            <h2>Income vs. Expenses</h2>
            <p>Your financial activity over the last 6 months.</p>
          </div>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyData}
              margin={{ top: 10, right: 10, left: 5, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis
                tickFormatter={(value) => `₹${value}`}
                width={75}
              />
              
              <Tooltip
                formatter={(value, name) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  name.toLowerCase() === "income" ? "Income" : "Expenses",
                ]}
              />

              <Legend />
              <Bar
                dataKey="income"
                name="Income"
                fill="#22a06b"
                radius={[5, 5, 0, 0]}
              />
              <Bar
                dataKey="expenses"
                name="Expenses"
                fill="#ef6b73"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="panel chart-panel">
        <div className="panel-heading">
          <div>
            <h2>Expense Breakdown</h2>
            <p>See where your money is going.</p>
          </div>
        </div>

        {expenseChartData.length === 0 ? (
          <div className="empty-state chart-empty">
            <span>◎</span>
            <strong>No expenses to display</strong>
            <p>Add an expense to see your category breakdown.</p>
          </div>
        ) : (
          <div className="chart-container pie-container">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius="75%"
                  paddingAngle={2}
                  labelLine={false}
                >
                  {expenseChartData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={chartColors[index % chartColors.length]}
                    />
                  ))}
                </Pie>

                <Tooltip
                  formatter={(value) =>
                    `₹${Number(value).toLocaleString("en-IN")}`
                  }
                />

                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </article>
    </section>
  );
}

export default Charts;
