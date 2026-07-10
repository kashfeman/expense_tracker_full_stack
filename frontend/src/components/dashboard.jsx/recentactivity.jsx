import { ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import EditAndDeleteExpenses from "../expenseList.jsx/editanddeleteexpenses";

function RecentActivity({ expenses, setExpenses }) {

    const navigate = useNavigate();

    const { handleDelete } =
        EditAndDeleteExpenses(expenses, setExpenses);

    // shared grid template for header + rows
    const gridCols = "grid grid-cols-[1fr_1fr_1.5fr_1fr_50px_50px]";

    return (
        <div className="bg-lime-50 w-full text-gray-500 flex flex-col ">

            {/* HEADER */}
            <div className="w-full flex justify-between">
                <h2 className="font-bold">Recent Activity</h2>

                {/* <button
                    className="flex gap-2 text-green-900"
                    onClick={() => navigate("/all-expenses")}
                >
                    <span>View all</span>
                    <ArrowUpRight />
                </button> */}
            </div>

            {/* LIST */}
            <div className="bg-white border border-gray-300 rounded-2xl w-full p-4">

                {/* COLUMN HEADER ROW */}
                {expenses && expenses.length > 0 && (
                    <div
                        className={`${gridCols} gap-4 border-b-2 border-gray-300 pb-3 mb-2 font-bold text-gray-600 text-base`}
                    >
                        <p>Date</p>
                        <p>Category</p>
                        <p>Note</p>
                        <p>Amount</p>
                        <p></p>
                        <p></p>
                    </div>
                )}

                {expenses && expenses.length > 0 ? (
                    expenses.slice(-5).reverse().map((item) => (
                        <div
                            key={item._id}
                            className={`${gridCols} gap-4 border-b py-3 items-center`}
                        >
                            <p className="truncate">{item.date?.slice(0, 10)}</p>
                            <p className="truncate">{item.category}</p>
                            <p className="truncate">{item.note}</p>
                            <p className="truncate">{item.amount}</p>

                            {/* EDIT → go to main page */}
                            <Pencil
                                className="text-gray-500 cursor-pointer justify-self-center"
                                size={20}
                                onClick={() => navigate("/all-expenses")}
                            />

                            {/* DELETE → works from hook */}
                            <Trash2
                                className="text-red-600 cursor-pointer justify-self-center"
                                size={20}
                                onClick={() => handleDelete(item._id)}
                            />
                        </div>
                    ))
                ) : (
                    <p className="text-center mt-10 text-gray-500">
                        No recent activity
                    </p>
                )}

            </div>
        </div>
    );
}

export default RecentActivity;