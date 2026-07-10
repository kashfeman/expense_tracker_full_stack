import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function ExpenseBarChart({ expenses= [] }) {

  const monthTotals = {};

  expenses.forEach((expense) => {

    const month = new Date(expense.date).toLocaleString(
      "default",
      { month: "short" }
    );

    if (monthTotals[month]) {
      monthTotals[month] += Number(expense.amount);
    } else {
      monthTotals[month] = Number(expense.amount);
    }

  });

  const data = Object.keys(monthTotals).map((month) => ({
    month,
    total: monthTotals[month],
  }));

  return (
    <BarChart width={550} height={350} data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="total" fill="#16a34a" />
    </BarChart>
  );
}

export default ExpenseBarChart;