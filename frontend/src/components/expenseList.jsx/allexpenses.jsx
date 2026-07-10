import { CirclePlus, Pencil, Trash2 } from "lucide-react";
import SideBar from "../dashboard.jsx/sidebar";
import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import useEditDeleteExpenses from "./editanddeleteexpenses";
import { API_BASE_URL } from "../../config";

function AllExpenses({ expenses = [], setExpenses }) {

    const navigate = useNavigate();

    const [category, SetCategory] = useState("All categories");
    const [month, SetMonth] = useState("All months");

    const {
        editingId,
        editedExpense,
        handleDelete,
        handleEdit,
        handleSave,
        handleChange
    } = useEditDeleteExpenses(expenses, setExpenses);

    const formatMonthYear = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleString("default", {
            month: "long",
            year: "numeric",
        });
    };

    const categories = useMemo(() => {
        const set = new Set(expenses.map(e => e.category));
        return ["All categories", ...Array.from(set)];
    }, [expenses]);

    const months = useMemo(() => {
        const set = new Set(expenses.map(e => formatMonthYear(e.date)));
        return ["All months", ...Array.from(set)];
    }, [expenses]);

    const filteredExpenses = expenses.filter((expense) => {
        const categoryMatch =
            category === "All categories" ||
            expense.category === category;

        const expenseMonth = formatMonthYear(expense.date);

        const monthMatch =
            month === "All months" ||
            expenseMonth === month;

        return categoryMatch && monthMatch;
    });

    const gridCols = "grid grid-cols-[1fr_1fr_1.5fr_1fr_50px_50px]";

    return (
        <div className="flex min-h-screen ">
            <SideBar />

            <div className="flex-1 bg-lime-50 min-h-screen gap-10 font-[Poppins] p-4 md:p-6 lg:p-8 text-xl flex flex-col ">

                <div className="flex justify-between">
                    <div className="flex flex-col">
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">
                            All Expenses
                        </h1>
                        <p className="text-gray-600">
                            {filteredExpenses.length} transactions
                        </p>
                    </div>

                    <button
                        className="flex gap-2 bg-green-900 rounded-2xl px-4 py-2 text-white font-bold"
                        onClick={() => navigate("/add-expense")}
                    >
                        <CirclePlus />
                        New Expense
                    </button>
                </div>

                <div className="flex font-bold gap-10">
                    <select
                        value={category}
                        onChange={(e) => SetCategory(e.target.value)}
                        className="border"
                    >
                        {categories.map((cat, i) => (
                            <option key={i} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>

                    <select
                        value={month}
                        onChange={(e) => SetMonth(e.target.value)}
                        className="border"
                    >
                        {months.map((m, i) => (
                            <option key={i} value={m}>
                                {m}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="bg-white border border-gray-300 rounded-2xl w-full p-4">

                    <div
                        className={`${gridCols} gap-4 border-b-2 border-gray-300 pb-3 mb-2 font-bold text-gray-600 text-base md:text-lg`}
                    >
                        <p>Date</p>
                        <p>Category</p>
                        <p>Note</p>
                        <p>Amount</p>
                        <p></p>
                        <p></p>
                    </div>

                    {filteredExpenses.length > 0 ? (
                        filteredExpenses.map((item) => (
                            <div
                                key={item._id}
                                className={`${gridCols} gap-4 border-b py-3 items-center`}
                            >
                                {editingId === item._id ? (
                                    <>
                                        <input
                                            type="date"
                                            name="date"
                                            value={editedExpense.date}
                                            onChange={handleChange}
                                            className="border rounded px-2 py-1 w-full"
                                        />
                                        <input
                                            type="text"
                                            name="category"
                                            value={editedExpense.category}
                                            onChange={handleChange}
                                            className="border rounded px-2 py-1 w-full"
                                        />
                                        <input
                                            type="text"
                                            name="note"
                                            value={editedExpense.note}
                                            onChange={handleChange}
                                            className="border rounded px-2 py-1 w-full"
                                        />
                                        <input
                                            type="number"
                                            name="amount"
                                            value={editedExpense.amount}
                                            onChange={handleChange}
                                            className="border rounded px-2 py-1 w-full"
                                        />
                                        <button
                                            onClick={handleSave}
                                            className="bg-green-700 text-white px-3 py-1 rounded col-span-2 justify-self-center"
                                        >
                                            Save
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <p className="truncate">{item.date?.slice(0, 10)}</p>
                                        <p className="truncate">{item.category}</p>
                                        <p className="truncate">{item.note}</p>
                                        <p className="truncate">${item.amount}</p>

                                        <Pencil
                                            className="text-gray-500 cursor-pointer justify-self-center"
                                            size={20}
                                            onClick={() => handleEdit(item)}
                                        />

                                        <Trash2
                                            className="text-red-600 cursor-pointer justify-self-center"
                                            size={20}
                                            onClick={() => handleDelete(item._id)}
                                        />
                                    </>
                                )}
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">
                            No expenses yet
                        </p>
                    )}

                </div>
            </div>
        </div>
    );
}

export default AllExpenses;