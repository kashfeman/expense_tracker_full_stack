import { useState } from "react";
import { API_BASE_URL } from "../../config";

export default function useEditDeleteExpenses(expenses, setExpenses) {

    const [editingId, setEditingId] = useState(null);

    const [editedExpense, setEditedExpense] = useState({
        amount: "",
        date: "",
        category: "",
        note: "",
    });

    async function handleDelete(id) {
        const confirmDelete = window.confirm("Delete this expense?");
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${API_BASE_URL}/api/expenses/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            });

            if (!res.ok) {
                const data = await res.json();
                alert(data.message || "Failed to delete expense");
                return;
            }

            setExpenses(expenses.filter((e) => e._id !== id));
        } catch (error) {
            console.error("Delete error:", error);
            alert("Something went wrong while deleting the expense.");
        }
    }

    function handleEdit(item) {
        setEditingId(item._id);
        setEditedExpense(item);
    }

    async function handleSave() {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${API_BASE_URL}/api/expenses/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(editedExpense),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Failed to update expense");
                return;
            }

            setExpenses(expenses.map((e) => (e._id === editingId ? data : e)));
            setEditingId(null);
        } catch (error) {
            console.error("Update error:", error);
            alert("Something went wrong while updating the expense.");
        }
    }

    function handleChange(e) {
        setEditedExpense({
            ...editedExpense,
            [e.target.name]: e.target.value,
        });
    }

    return {
        editingId,
        editedExpense,
        setEditedExpense,
        handleDelete,
        handleEdit,
        handleSave,
        handleChange
    };
}