import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import SignupLoginCommon from "./signuplogincommon";
import { API_BASE_URL } from "../config";

function Login() {
    const navigate = useNavigate();
    const [loginemail, SetLoginEmail] = useState("");
    const [loginpassword, SetLoginPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleLoginEmailChange(e) {
        SetLoginEmail(e.target.value);
    }
    function handleLoginPasswordChange(e) {
        SetLoginPassword(e.target.value);
    }

    async function handleLogin(e) {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: loginemail, password: loginpassword }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Invalid credentials");
                setIsSubmitting(false);
                return;
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem(
                "user",
                JSON.stringify({ _id: data._id, name: data.name, email: data.email })
            );

            navigate("/homepage");
        } catch (error) {
            console.error("Login error:", error);
            alert("Something went wrong. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (

        <div className="bg-[#EEF1E9] w-screen min-h-screen flex flex-col items-center">
            <div className="bg-white w-full max-w-md mx-auto mt-25 font-[Poppins] rounded-2xl text-sm md:text-xl lg:text-2xl mb-20">

               <SignupLoginCommon/>

                <form className="flex flex-col gap-4 mt-4 ml-4 mr-4 text-sm md:text-xl"
                    onSubmit={handleLogin}>

                    <label>Email</label>
                    <input type="email"
                        placeholder="Enter email"
                        value={loginemail}
                        onChange={handleLoginEmailChange}
                    />
                    <label>Password</label>
                    <input type="password"
                        placeholder="Enter password"
                        value={loginpassword}
                        onChange={handleLoginPasswordChange}
                    />
                    <div className="flex justify-between mr-4">
                        <p>Remember me</p>
                        <Link to="/login" className="text-green-950 font-bold">Forgot password?</Link>
                    </div>

                    <div className="flex flex-col justify-center items-center gap-4 mt-6 text-sm md:text-xl mb-10">
                        <button className="bg-green-900 w-3/4 rounded text-white flex justify-center items-center gap-1 border border-green-900 "
                            type="submit"
                            disabled={isSubmitting}>
                            <span>{isSubmitting ? "Logging in..." : "Login"}</span>
                            <ArrowRight className="size-5 mt-[2px]" />
                        </button>
                        <p>New to Ledger?
                            <Link to="/signup" className="text-green-950 font-bold" >Create one</Link>
                        </p>
                    </div>

                </form>

            </div>
        </div>

    )
}

export default Login;