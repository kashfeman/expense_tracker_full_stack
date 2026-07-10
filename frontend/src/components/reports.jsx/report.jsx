import ExpenseBarChart from "./expensechart";
import ExpensePie from "./expensepie";
import SideBar from "../dashboard.jsx/sidebar";

function Report({expenses}){
    console.log(expenses);
    return(
         <div className="flex min-h-screen ">
            <SideBar />
            <div className="flex-1 bg-lime-50 min-h-screen gap-10 font-[Poppins] p-4 md:p-6 lg:p-8 text-xl flex flex-col ">
                <div className="flex h-100  justify-center items-center bg-white border-2 border-gray-400 rounded-2xl ">
            <ExpensePie expenses={expenses}/>        
        </div>
         <div className="flex h-110 justify-center items-center bg-white border-2 border-gray-400 rounded-2xl ">
                <ExpenseBarChart className="mt-10" expenses={expenses}/>
            </div>
        </div>
        </div>
    )
}

export default Report;