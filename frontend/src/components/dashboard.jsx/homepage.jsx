import {CirclePlus, Wallet,TrendingUp,ArrowUpRight,Layers,} from "lucide-react";
import BudgetHealth from "../budgethealth";
import RecentActivity from "./recentactivity";
import SideBar from "./sidebar";
import { useNavigate } from "react-router-dom";

function HomePage({ expenses, budgets ,setExpenses}) {
    const navigate = useNavigate();
    const date = new Date().toDateString();

    const currentMonth = new Date().toLocaleString("default", {
        month: "long",
    });

    const currentYear = new Date().getFullYear();

    const currentBudget =
        budgets.find(
            (item) =>
                item.month === currentMonth &&
                item.year === currentYear
        )?.amount || 0;

    const currentMonthExpenses = expenses.filter((expense) => {
        const expenseDate = new Date(expense.date);

        return (
            expenseDate.toLocaleString("default", { month: "long" }) === currentMonth &&
            expenseDate.getFullYear() === currentYear
        );
    });

    // Total Spent
    const totalSpent = currentMonthExpenses.reduce(
        (sum, expense) => sum + Number(expense.amount),
        0
    );

    // Remaining Budget
    const remainingBudget = currentBudget - totalSpent;

    // Total Entries
    const totalEntries = currentMonthExpenses.length;

    // Budget Percentage
    const budgetPercentage =
        currentBudget > 0
            ? (totalSpent / currentBudget) * 100
            : 0;

    // Top Category
    const categoryTotals = {};

    currentMonthExpenses.forEach((expense) => {
        const category = expense.category;

        if (!categoryTotals[category]) {
            categoryTotals[category] = 0;
        }

        categoryTotals[category] += Number(expense.amount);
    });

    let topCategory = "No Category";
    let topCategoryAmount = 0;

    for (const category in categoryTotals) {
        if (categoryTotals[category] > topCategoryAmount) {
            topCategory = category;
            topCategoryAmount = categoryTotals[category];
        }
    }

    return (
        <div className="flex min-h-screen">
            <SideBar />

            <div className="flex-1 bg-lime-50 min-h-screen font-[Poppins] p-4 md:p-6 lg:p-8 text-xl flex flex-col">
                <p className="text-gray-500">{date}</p>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-6">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                        Your month at a glance
                    </h1>

                    <button
                        className="flex gap-2 bg-green-900 rounded-2xl items-center justify-center px-4 py-2 text-white font-bold w-full md:w-auto"
                        onClick={() => navigate("/add-expense")}
                    >
                        <CirclePlus />
                        <span>New Expense</span>
                    </button>
                </div>

                <div className="bg-lime-50 mt-8 md:mt-12 rounded-2xl p-4 md:p-6 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">

                        {/* Spent This Month */}

                        <div className="bg-white h-auto w-full flex flex-col rounded-2xl justify-between p-5">
                            <div className="flex justify-between text-gray-500 font-bold">
                                <p>SPENT THIS MONTH</p>
                                <Wallet className="text-green-900" />
                            </div>

                            <h1 className="text-2xl md:text-3xl font-bold">
                                ${totalSpent.toFixed(2)}
                            </h1>

                            <p className="text-gray-500">
                                {totalEntries} transaction{totalEntries !== 1 ? "s" : ""}
                            </p>
                        </div>

                        {/* Top Category */}

                        <div className="bg-white h-auto w-full flex flex-col rounded-2xl justify-between p-5">
                            <div className="flex justify-between text-gray-500 font-bold">
                                <p>TOP CATEGORY</p>
                                <TrendingUp className="text-yellow-600" />
                            </div>

                            <h1 className="text-2xl md:text-3xl font-bold">
                                {topCategory}
                            </h1>

                            <p className="text-gray-500">
                                ${topCategoryAmount.toFixed(2)} spent
                            </p>
                        </div>

                        {/* Logged Entries */}

                        <div className="bg-white h-auto w-full flex flex-col rounded-2xl justify-between p-5">
                            <div className="flex justify-between text-gray-500 font-bold">
                                <p>LOGGED ENTRIES</p>
                                <Layers className="text-red-700" />
                            </div>

                            <h1 className="text-2xl md:text-3xl font-bold">
                                {totalEntries}
                            </h1>

                            <p className="text-gray-500">all time</p>
                        </div>

                        {/* Budget Left */}

                        <div className="bg-white h-auto w-full flex flex-col rounded-2xl justify-between p-5">
                            <div className="flex justify-between text-gray-500 font-bold">
                                <p>BUDGET LEFTS</p>
                                <ArrowUpRight className="text-green-900" />
                            </div>

                            <h1 className="text-2xl md:text-3xl font-bold">
                                ${remainingBudget.toFixed(2)}
                            </h1>

                            <p className="text-gray-500">
                                of ${currentBudget.toFixed(2)} budget
                            </p>
                        </div>
                    </div>
                </div>

                <BudgetHealth
                    spent={totalSpent}
                    remaining={remainingBudget}
                    percentage={budgetPercentage}
                />

                <RecentActivity expenses={expenses}  setExpenses={setExpenses}/>
            </div>
        </div>
    );
}

export default HomePage;