import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import SignupLoginCommon from "./signuplogincommon";
import { API_BASE_URL } from "../config";

function Signup() {

    const navigate = useNavigate();
    const [name, SetName] = useState("");
    const [email, SetEmail] = useState("");
    const [password, SetPassword] = useState("");
    const [confirmPassword, SetConfirmPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    function handleNameChange(e) {
        SetName(e.target.value);
    }
    function handleEmailChange(e) {
        SetEmail(e.target.value);
    }
    function handlePasswordChange(e) {
        SetPassword(e.target.value);
    }
    function handleConfirmPasswordChange(e) {
        SetConfirmPassword(e.target.value);
    }

    async function CreateAccount(e) {
        e.preventDefault();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        setIsSubmitting(true);

        try {
            const res = await fetch(`${API_BASE_URL}/api/auth/signup`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Signup failed. Please try again.");
                setIsSubmitting(false);
                return;
            }

            // Store token + user so they're logged in immediately
            localStorage.setItem("token", data.token);
            localStorage.setItem(
                "user",
                JSON.stringify({ _id: data._id, name: data.name, email: data.email })
            );

            navigate("/homepage");
        } catch (error) {
            console.error("Signup error:", error);
            alert("Something went wrong. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="bg-[#EEF1E9] w-screen min-h-screen flex flex-col items-center">
            <div className="bg-white w-full max-w-md mx-auto mt-15 font-[Poppins] rounded-2xl text-sm md:text-xl lg:text-2xl mb-20">

               <SignupLoginCommon/>

                <div className="flex flex-col justify-center items-center mt-4 gap-2 ">
                    <h1 className="text-black font-bold text-sm md:text-xl">Create your account</h1>
                    <p className="text-gray-500 text-sm md:text-xl">Takes less than a minute — no card required.</p>
                </div>

                <form className="flex flex-col gap-4 mt-4 ml-4 text-sm md:text-xl"
                    onSubmit={CreateAccount}>
                    <label>Full Name</label>
                    <input type="text"
                        placeholder="Enter username"
                        value={name}
                        onChange={handleNameChange}
                    />
                    <label>Email</label>
                    <input type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={handleEmailChange}
                    />
                    <label>Password</label>
                    <input type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={handlePasswordChange}
                    />
                    <label>Confirm Password</label>
                    <input type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={handleConfirmPasswordChange}
                    />

                    <p>I agree to the Terms and Privacy Policy.</p>

                    <div className="flex flex-col justify-center items-center gap-4 mt-6 mb-10">
                        <button className="bg-green-900 w-3/4 rounded text-white flex justify-center items-center gap-1 border border-green-900 "
                            type="submit"
                            disabled={isSubmitting}>
                            <span>{isSubmitting ? "Creating..." : "Create Account"}</span>
                            <ArrowRight className="size-5 mt-[2px]" />
                        </button>
                        <p>Already have an account?<Link to="/login" className="text-green-950 font-bold"> Log in</Link></p>
                    </div>
                </form>

            </div>
        </div>
    )
}

export default Signup;