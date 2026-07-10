import { Link, useLocation } from "react-router-dom";
import logo from "../assets/logo.png";

function SignupLoginCommon() {
    const location = useLocation();

    return (
        <>
            <div className="flex flex-col justify-center items-center mt-12 gap-2">
                <img src={logo} alt="Logo" className="w-12 h-12" />
                <h1 className="font-bold text-2xl">Ledger</h1>
                <p className="text-gray-500">Personal expense tracker</p>
            </div>

            <div className="max-w-100 min-h-10 rounded-xl bg-[#EEF1E9] flex justify-evenly mt-6 mx-auto">

                <Link
                    to="/login"
                    className={`w-1/2 py-3 m-[5px] rounded-xl text-center ${
                        location.pathname === "/login"
                            ? "bg-white shadow"
                            : ""
                    }`}
                >
                    Login
                </Link>

                <Link
                    to="/signup"
                    className={`w-1/2 py-3 m-[5px] rounded-xl text-center ${
                        location.pathname === "/signup"
                            ? "bg-white shadow"
                            : ""
                    }`}
                >
                    Sign up
                </Link>

            </div>
        </>
    );
}

export default SignupLoginCommon;