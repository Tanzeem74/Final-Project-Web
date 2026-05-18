import { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import app from '../../firebase/firebase.config';
import { Link } from 'react-router'; // useNavigate use korte paren jodi redirect lagbe

const auth = getAuth(app);

const ForgetPass = () => {
    useEffect(() => {
        document.title = "Reset Password | My App";
    }, []);

    const emailRef = useRef();

    const handleForgetPassword = (e) => {
        e.preventDefault();
        const email = emailRef.current.value;

        if (!email) {
            toast.error("Please enter your email address!");
            return;
        }

        sendPasswordResetEmail(auth, email)
            .then(() => {
                toast.success('Password reset email sent! Check your inbox.');
                emailRef.current.value = ""; // Input clear kora
            })
            .catch((error) => {
                console.error("Reset Error:", error.code);
                // Specific error handling
                if (error.code === 'auth/user-not-found') {
                    toast.error("No account found with this email.");
                } else if (error.code === 'auth/invalid-email') {
                    toast.error("Invalid email address.");
                } else {
                    toast.error("Something went wrong. Try again later.");
                }
            });
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-100">
                {/* Header Section */}
                <div className="bg-primary p-6 text-center">
                    <h2 className="text-2xl font-bold text-white">Reset Password</h2>
                    <p className="text-blue-100 text-sm mt-1">We will send a reset link to your email</p>
                </div>

                {/* Form Section */}
                <form onSubmit={handleForgetPassword} className="p-8">
                    <div className="form-control w-full">
                        <label className="label">
                            <span className="label-text font-semibold text-slate-600">Email Address</span>
                        </label>
                        <input 
                            ref={emailRef} 
                            type="email" 
                            placeholder="your-email@example.com" 
                            className="input input-bordered w-full focus:input-primary transition-all duration-300" 
                            required 
                        />
                    </div>

                    <button className="btn btn-primary w-full mt-6 text-white normal-case text-lg shadow-lg shadow-blue-200">
                        Send Reset Link
                    </button>

                    <div className="divider my-6 opacity-50">OR</div>

                    <div className="text-center">
                        <Link to="/auth/login" className="link link-primary no-underline font-medium hover:underline">
                            Back to Login
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgetPass;