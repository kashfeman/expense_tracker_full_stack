import SideBar from "../dashboard.jsx/sidebar";
import { useState } from "react";
import { API_BASE_URL } from "../../config";

function MonthlyBudget({ budgets, setBudgets }) {

    const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    const currentYear = new Date().getFullYear();

    const [selectedMonth, setSelectedMonth] = useState(months[new Date().getMonth()]);
    const [amount, setAmount] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSave() {

        if (!amount || Number(amount) <= 0) {
            alert("Please enter a valid budget.");
            return;
        }

        setIsSubmitting(true);

        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${API_BASE_URL}/api/budgets`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    month: selectedMonth,
                    year: currentYear,
                    amount: Number(amount),
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Failed to save budget");
                setIsSubmitting(false);
                return;
            }

            // Backend upserts (create or update) — so replace if same month/year exists, else add
            const existingIndex = budgets.findIndex(
                (item) => item._id === data._id
            );

            if (existingIndex !== -1) {
                const updated = [...budgets];
                updated[existingIndex] = data;
                setBudgets(updated);
            } else {
                setBudgets([...budgets, data]);
            }

            setAmount("");
            alert("Budget saved successfully!");
        } catch (error) {
            console.error("Error saving budget:", error);
            alert("Something went wrong while saving the budget.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="flex min-h-screen">

            <SideBar />

            <div className="flex-1 bg-lime-50 min-h-screen p-8 font-[Poppins]">

                <h1 className="text-4xl font-bold">
                    Monthly Budget
                </h1>

                <p className="text-gray-600 mt-2">
                    Set budget for any month
                </p>

                <div className="bg-white mt-8 w-[750px] rounded-2xl border-2 border-lime-100 p-8">

                    <div className="flex flex-col gap-5">

                        <div>

                            <label className="font-bold">
                                Select Month
                            </label>

                            <select
                                value={selectedMonth}
                                onChange={(e) =>
                                    setSelectedMonth(e.target.value)
                                }
                                className="bg-lime-50 border rounded h-10 w-80 mt-2 pl-3 ml-8"
                            >
                                {months.map((month) => (
                                    <option
                                        key={month}
                                        value={month}
                                    >
                                        {month}
                                    </option>
                                ))}
                            </select>

                        </div>

                        <div>

                            <label className="font-bold">
                                Monthly Budget
                            </label>

                            <input
                                type="number"
                                value={amount}
                                onChange={(e) =>
                                    setAmount(e.target.value)
                                }
                                placeholder="Enter budget"
                                className="bg-lime-50 border rounded h-10 w-80 mt-2 pl-3 ml-3"
                            />

                        </div>

                        <button
                            onClick={handleSave}
                            disabled={isSubmitting}
                            className="bg-green-900 text-white rounded-xl p-3 w-40 hover:bg-green-800"
                        >
                            {isSubmitting ? "Saving..." : "Save Budget"}
                        </button>

                    </div>

                </div>

                <div className="bg-white mt-8 w-[750px] rounded-2xl border-2 border-lime-100 p-8">

                    <h2 className="text-2xl font-bold mb-6">
                        Saved Budgets
                    </h2>

                    {
                        budgets.length === 0 ? (

                            <p className="text-gray-500">
                                No budgets added yet.
                            </p>

                        ) : (

                            <table className="w-full">

                                <thead>

                                    <tr className="border-b">

                                        <th className="text-left p-2">
                                            Month
                                        </th>

                                        <th className="text-left p-2">
                                            Year
                                        </th>

                                        <th className="text-left p-2">
                                            Budget
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {
                                        budgets.map((item) => (

                                            <tr
                                                key={item._id}
                                                className="border-b"
                                            >

                                                <td className="p-2">
                                                    {item.month}
                                                </td>

                                                <td className="p-2">
                                                    {item.year}
                                                </td>

                                                <td className="p-2 text-green-700 font-semibold">
                                                    ${item.amount}
                                                </td>

                                            </tr>

                                        ))
                                    }

                                </tbody>

                            </table>

                        )
                    }

                </div>

            </div>

        </div>
    );
}

export default MonthlyBudget;