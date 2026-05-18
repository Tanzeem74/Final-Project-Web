import { Link } from "react-router";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../provider/AuthContext";

const Home = () => {
    useEffect(() => {
            document.title = "Home - Page";
        }, []);
    const { user } = useContext(AuthContext);

    return (
        <div className="min-h-screen bg-base-100">
            
            <div className="hero min-h-[70vh] bg-linear-to-r from-blue-700 to-indigo-800 text-white">
                <div className="hero-content text-center">
                    <div className="max-w-2xl">
                        <h1 className="text-5xl font-extrabold mb-6">Take Control of Your Digital Identity</h1>
                        <p className="text-xl mb-8 opacity-90">
                            A seamless and secure Profile Management System to organize your personal information, update your status, and stay connected.
                        </p>
                        <div className="flex justify-center gap-4">
                            {user ? (
                                <Link to="/profile" className="btn btn-lg btn-secondary px-8 shadow-lg">
                                    Manage My Profile
                                </Link>
                            ) : (
                                <>
                                    <Link to="/auth/register" className="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-blue-700 px-8">
                                        Join Now
                                    </Link>
                                    <Link to="/auth/login" className="btn btn-lg bg-white text-blue-700 border-none px-8 shadow-lg">
                                        Login
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            
            <div className="max-w-6xl mx-auto py-20 px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-800">What You Can Do</h2>
                    <div className="w-20 h-1.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="card bg-white shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-blue-500">
                        <div className="card-body items-center text-center">
                            <div className="text-5xl mb-4 text-blue-500">🔐</div>
                            <h3 className="card-title text-2xl mb-2">Secure Access</h3>
                            <p className="text-gray-600">State-of-the-art Firebase authentication to keep your personal account protected at all times.</p>
                        </div>
                    </div>
                    <div className="card bg-white shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-indigo-500">
                        <div className="card-body items-center text-center">
                            <div className="text-5xl mb-4 text-indigo-500">👤</div>
                            <h3 className="card-title text-2xl mb-2">Beautiful Profiles</h3>
                            <p className="text-gray-600">View your information in a clean, professional layout designed for clarity and elegance.</p>
                        </div>
                    </div>
                    <div className="card bg-white shadow-xl hover:-translate-y-2 transition-transform duration-300 border-t-4 border-purple-500">
                        <div className="card-body items-center text-center">
                            <div className="text-5xl mb-4 text-purple-500">⚙️</div>
                            <h3 className="card-title text-2xl mb-2">Easy Updates</h3>
                            <p className="text-gray-600">Quickly update your name, photo, and bio with real-time Firestore database synchronization.</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-gray-50 py-16">
                <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
                    <div className="md:w-1/2">
                        <h3 className="text-3xl font-bold mb-4 text-gray-800">Designed for Productivity</h3>
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Our platform focuses on what matters most: simplicity and speed. Whether you are updating your display picture or managing your account settings, we ensure the experience is frictionless.
                        </p>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">✅ <span className="font-medium">Real-time Data Sync</span></li>
                            <li className="flex items-center gap-3">✅ <span className="font-medium">Mobile Responsive Design</span></li>
                            <li className="flex items-center gap-3">✅ <span className="font-medium">Cloud Database Storage</span></li>
                        </ul>
                    </div>
                    <div className="md:w-1/2 grid grid-cols-2 gap-4">
                        <div className="p-6 bg-white rounded-2xl shadow-sm text-center">
                            <h4 className="text-3xl font-bold text-blue-600">100%</h4>
                            <p className="text-sm text-gray-500">Uptime</p>
                        </div>
                        <div className="p-6 bg-white rounded-2xl shadow-sm text-center">
                            <h4 className="text-3xl font-bold text-indigo-600">Instant</h4>
                            <p className="text-sm text-gray-500">Database Sync</p>
                        </div>
                    </div>
                </div>
            </div>        
        </div>
    );
};

export default Home;