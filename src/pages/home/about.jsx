import { useEffect } from "react";
import { Link } from "react-router";

const About = () => {
    useEffect(() => {
            document.title = "Login - Page";
        }, []);
    return (
        <div className="min-h-screen bg-base-100">
            <div className="bg-blue-600 py-16 text-white text-center">
                <h1 className="text-4xl font-bold mb-4">About ProfilePro</h1>
                <p className="max-w-xl mx-auto opacity-90 px-4">
                    A robust, secure, and user-friendly Profile Management System designed to help you manage your digital presence with ease.
                </p>
            </div>

            <div className="max-w-5xl mx-auto py-16 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold mb-4 text-gray-800">Our Mission</h2>
                        <p className="text-gray-600 leading-relaxed mb-4">
                            In an age where digital identity is everything, our mission is to provide a platform that is both powerful and incredibly simple. We believe that managing your personal data shouldn't be a chore.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Built with the latest web technologies, ProfilePro ensures that your information is synced across devices instantly, allowing you to focus on what matters while we handle the data.
                        </p>
                    </div>
                    <div className="bg-gray-200 rounded-2xl h-64 flex items-center justify-center text-gray-400 font-bold">
                        <img src="https://miro.medium.com/1*a0OHTAQ-eHPpQxYRDp8WvQ.jpeg" alt="" />
                    </div>
                </div>

                <div className="mt-24">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">The Technology Behind</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="p-6 bg-white shadow-lg rounded-xl border-b-4 border-blue-500">
                            <h3 className="font-bold text-xl mb-2">React</h3>
                            <p className="text-sm text-gray-500">Fast UI Rendering</p>
                        </div>
                        <div className="p-6 bg-white shadow-lg rounded-xl border-b-4 border-orange-500">
                            <h3 className="font-bold text-xl mb-2">Firebase</h3>
                            <p className="text-sm text-gray-500">Secure Authentication</p>
                        </div>
                        <div className="p-6 bg-white shadow-lg rounded-xl border-b-4 border-yellow-500">
                            <h3 className="font-bold text-xl mb-2">Firestore</h3>
                            <p className="text-sm text-gray-500">Real-time NoSQL DB</p>
                        </div>
                        <div className="p-6 bg-white shadow-lg rounded-xl border-b-4 border-teal-500">
                            <h3 className="font-bold text-xl mb-2">Tailwind</h3>
                            <p className="text-sm text-gray-500">Modern Styling</p>
                        </div>
                    </div>
                </div>

                <div className="mt-24 bg-base-200 rounded-3xl p-10">
                    <h2 className="text-3xl font-bold text-center mb-10">System Highlights</h2>
                    <div className="space-y-6">
                        <div className="flex gap-4 items-start">
                            <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">✔</div>
                            <div>
                                <h4 className="font-bold text-lg">Full CRUD Support</h4>
                                <p className="text-gray-600 italic text-sm">Create, Read, and Update your profile details in real-time.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">✔</div>
                            <div>
                                <h4 className="font-bold text-lg">Instant Profile Updates</h4>
                                <p className="text-gray-600 italic text-sm">Change your photo or name and see the results instantly without page reloads.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="bg-blue-100 text-blue-600 p-2 rounded-lg">✔</div>
                            <div>
                                <h4 className="font-bold text-lg">Responsive & Accessible</h4>
                                <p className="text-gray-600 italic text-sm">Designed to look perfect on smartphones, tablets, and desktops.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-20">
                    <h3 className="text-2xl font-bold mb-6">Ready to join our community?</h3>
                    <Link to="/auth/register" className="btn btn-primary bg-blue-600 border-none px-10">
                        Create Your Profile Today
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default About;