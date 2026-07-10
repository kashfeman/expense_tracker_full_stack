import { ArrowLeft, Check, X } from "lucide-react";
import SideBar from "../dashboard.jsx/sidebar";
import { useState } from "react";
import AllExpenses from "../expenseList.jsx/allexpenses";
import RecentActivity from "../dashboard.jsx/recentactivity";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config";
// remove: const API_BASE_URL = "http://localhost:5000";

function InputExpense({ expenses, setExpenses, budget, setBudget }) {

    const navigate = useNavigate();
    const date = new Date().toDateString();
    const [amount, SetAmount] = useState("");
    const [newdate, SetNewDate] = useState("");
    const [category, SetCategory] = useState("");
    const [note, SetNote] = useState("");
    const [selected, setSelected] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleAmount(event) {
        SetAmount(event.target.value);
    }
    function handleDate(event) {
        SetNewDate(event.target.value);
    }
    function handleCategory(event) {
        SetCategory(event.target.value);
    }
    function handleNote(event) {
        SetNote(event.target.value);
    }

    async function handleAddExpense(e) {
        e.preventDefault();

        // 1. Validation checks
        if (!amount || Number(amount) <= 0) {
            alert("Please enter a valid positive amount");
            return;
        }

        if (!newdate) {
            alert("Please select a date");
            return;
        }

        if (!category) {
            alert("Please select a category");
            return;
        }

        // 2. Build payload
        const newExpense = {
            amount: Number(amount),
            date: newdate,
            note,
            category,
        };

        setIsSubmitting(true);

        try {
            const token = localStorage.getItem("token"); // adjust key if you store it differently

            const res = await fetch(`${API_BASE_URL}/api/expenses`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(newExpense),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Failed to add expense. Please try again.");
                setIsSubmitting(false);
                return;
            }

            // 3. Use the saved expense returned from the backend (has _id, createdAt, etc.)
            setExpenses([...expenses, data]);

            // 4. Reset form
            SetAmount("");
            SetNewDate("");
            SetCategory("");
            SetNote("");

            // 5. Navigate after success
            navigate("/all-expenses");
        } catch (error) {
            console.error("Error adding expense:", error);
            alert("Something went wrong while saving the expense. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="flex min-h-screen ">
            <SideBar />
            <div className="flex-1 bg-lime-50 min-h-screen font-[Poppins] p-4 md:p-6 lg:p-8 text-xl flex flex-col ">

                <div className="flex gap-2">
                    <ArrowLeft className="size-5 mt-[4px] " />
                    <button className="cursor-pointer" onClick={() => navigate("/all-expenses")}>Back to expenses</button>
                </div>

                <div className="mt-5">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold">Add an expense</h1>
                    <p className="text-gray-600 text-[20px] md:text-xl lg:text-2xl ">
                        Log a purchase so it shows up in your dashboard and reports.
                    </p>
                </div>

                <div className="bg-white h-120 w-200 mt-10 rounded-2xl border-2 border-lime-100">

                    <form
                        className="flex flex-col gap-4 mt-4 ml-4 text-sm md:text-xl"
                        onSubmit={handleAddExpense}
                    >

                        <div className="flex gap-5 ">

                            <div className="flex flex-col w-90 gap-3 font-bold">
                                <label>Amount</label>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={handleAmount}
                                    placeholder="$ 0.0"
                                    className="bg-lime-50 border h-10 rounded pl-4"
                                />
                            </div>

                            <div className="flex flex-col w-90 gap-3 font-bold">
                                <label>Date</label>
                                <input
                                    type="date"
                                    onChange={handleDate}
                                    value={newdate}
                                    className="bg-lime-50 border h-10 rounded text-gray-500 pl-4"
                                />
                            </div>

                        </div>

                        <div className="flex flex-col font-bold gap-4">
                            <p>Category</p>
                            <div className="flex gap-3 text-gray-500 ">
                                <button type="button" onClick={() => SetCategory("Food")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Food" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}> Food</button>
                                <button type="button" onClick={() => SetCategory("Transport")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Transport" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}>Transport</button>
                                <button type="button" onClick={() => SetCategory("Shopping")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Shopping" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}>Shopping</button>
                                <button type="button" onClick={() => SetCategory("Bills")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Bills" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}>Bills</button>
                                <button type="button" onClick={() => SetCategory("Entertainment")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Entertainment" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}>Entertainment</button>
                                <button type="button" onClick={() => SetCategory("Health")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Health" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}>Health</button>
                                <button type="button" onClick={() => SetCategory("Other")}
                                    className={`border rounded-2xl p-2 
                                        ${category === "Other" ? "bg-green-900 text-white" : "bg-white text-gray-500"}`}>... Other</button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-5 mr-10">
                            <p className="font-bold ">Note (optional)</p>

                            <textarea
                                type="text"
                                value={note}
                                onChange={handleNote}
                                placeholder="What was this for?"
                                className="w-full min-h-25 bg-lime-50 border border-gray-200 rounded p-[5px] resize-none"
                            />

                        </div>

                        <div className="flex gap-10 ">

                            <div className="flex border border-gray-200 bg-green-900 text-white font-bold p-3 rounded-2xl ">
                                <Check className="mt-[2px]" />
                                <button type="submit"
                                    className="cursor-pointer"
                                    disabled={isSubmitting}>
                                    {isSubmitting ? "Adding..." : "Add expense"}
                                </button>
                            </div>

                            <div className="flex border border-gray-200 text-gray-600 font-bold p-3 rounded-2xl hover:bg-red-600 hover:text-white ">
                                <X className="mt-[3px]" />
                                <button type="button" 
                                className="cursor-pointer"
                                onClick={() => {
                                    setSelected(!selected);
                                    SetAmount("");
                                    SetNewDate("");
                                    SetCategory("");
                                    SetNote("");
                                }} >Cancel</button>
                            </div>

                        </div>

                    </form>

                </div>

            </div>
        </div>
    );
}

export default InputExpense;