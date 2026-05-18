import { useContext, useEffect, useState } from "react";
import { db } from "../firebase/firebase.config";
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { deleteUser } from "firebase/auth";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthContext";
import { FaUserEdit, FaCamera, FaEnvelope, FaCalendarAlt, FaShieldAlt } from "react-icons/fa";

const Profile = () => {
    useEffect(() => {
        document.title = "Profile-Page";
    }, []);
    const { user ,logOut } = useContext(AuthContext);
    const [dbUser, setDbUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    //read
    useEffect(() => {
        const fetchUserData = async () => {
            if (user?.email) {
                try {
                    const docRef = doc(db, "users", user.email);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setDbUser(docSnap.data());
                    }
                } catch (error) {
                    console.error("Error fetching user:", error);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchUserData();
    }, [user?.email]);

    //update
    const handleUpdate = async (e) => {
        e.preventDefault();
        const newName = e.target.name.value;
        const newPhoto = e.target.photo.value;

        try {
            const userRef = doc(db, "users", user.email);
            await updateDoc(userRef, {
                name: newName,
                photoURL: newPhoto,
                updatedAt: new Date().toISOString()
            });
            setDbUser({ ...dbUser, name: newName, photoURL: newPhoto });
            toast.success("Profile updated successfully!");
        } catch (error) {
            toast.error("Failed to update profile!");
            console.error(error);
        }
    };

    //dlete
    const handleDeleteAccount = async () => {
        const confirmDelete = window.confirm("WARNING: Are you sure? This will permanently delete your account and all data.");

        if (confirmDelete) {
            try {
                await deleteDoc(doc(db, "users", user.email));
                await deleteUser(user);
                await logOut();
                setDbUser(null);
                toast.success("Account deleted permanently.");
                navigate("/auth/register");
            } catch (error) {
                console.error("Delete Error:", error);
                toast.error("Security: Please logout and login again to delete your account.");
            }
        }
    };
    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">

                <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8 border border-slate-100">
                    <div className="h-32 bg-linear-to-r from-blue-600 to-indigo-700"></div>
                    <div className="px-8 pb-8">
                        <div className="relative flex justify-between items-end -mt-16 mb-6">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-3xl border-4 border-white overflow-hidden shadow-2xl bg-white">
                                    <img
                                        src={dbUser?.photoURL || user?.photoURL}
                                        className="w-full h-full object-cover"
                                        alt="Profile"
                                    />
                                </div>
                                <div className="absolute bottom-2 right-2 p-2 bg-white rounded-xl shadow-lg cursor-pointer hover:bg-slate-50 text-blue-600 transition-all">
                                    <FaCamera size={18} />
                                </div>
                            </div>
                            <div className="flex gap-3 mb-2">
                                <span className="badge badge-lg bg-green-100 text-green-700 border-none font-bold p-4 uppercase tracking-wider">Active Now</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                            <div>
                                <h1 className="text-3xl font-extrabold text-slate-800">{dbUser?.name || user?.displayName}</h1>
                                <p className="text-slate-500 flex items-center gap-2 mt-1">
                                    <FaEnvelope /> {user?.email}
                                </p>
                                <div className="flex gap-4 mt-4">
                                    <div className="flex items-center gap-2 text-sm bg-slate-100 px-3 py-1 rounded-full text-slate-600">
                                        <FaCalendarAlt /> Joined {new Date(user?.metadata?.creationTime).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-2 text-sm bg-blue-50 px-3 py-1 rounded-full text-blue-600">
                                        <FaShieldAlt /> User Verified
                                    </div>
                                </div>
                            </div>


                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Account Status</p>
                                    <p className="text-xl font-bold text-slate-700 mt-1">Premium</p>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Last Login</p>
                                    <p className="text-xl font-bold text-slate-700 mt-1">Today</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
                            <div className="divider opacity-50"></div>
                            <button
                                onClick={() => toast.info("Password reset link sent to email!")}
                                className="w-full btn btn-outline border-slate-200 hover:bg-slate-50 hover:text-blue-600 text-slate-600 normal-case rounded-xl"
                            >
                                Change Password
                            </button>
                            <div className="mt-12 p-8 bg-red-50 rounded-3xl border border-red-100 mb-10">
                                <h3 className="text-xl font-bold text-red-700 mb-2">Danger Zone</h3>
                                <p className="text-sm text-red-600 mb-6">
                                    Once you delete your account, there is no going back. Please be certain.
                                </p>
                                <button
                                    onClick={handleDeleteAccount}
                                    className="btn bg-red-600 hover:bg-red-700 text-white border-none rounded-2xl normal-case"
                                >
                                    Delete My Account
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
                                    <FaUserEdit size={24} />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800">Edit Profile Information</h3>
                            </div>

                            <form onSubmit={handleUpdate} className="space-y-6">
                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-bold text-slate-600 uppercase tracking-wide text-xs">Full Name</span>
                                    </label>
                                    <input
                                        name="name"
                                        type="text"
                                        defaultValue={dbUser?.name || user?.displayName}
                                        className="input input-lg bg-slate-50 border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all rounded-2xl"
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <div className="form-control">
                                    <label className="label">
                                        <span className="label-text font-bold text-slate-600 uppercase tracking-wide text-xs">Photo URL</span>
                                    </label>
                                    <input
                                        name="photo"
                                        type="text"
                                        defaultValue={dbUser?.photoURL || user?.photoURL}
                                        className="input input-lg bg-slate-50 border-slate-200 focus:bg-white focus:ring-4 focus:ring-blue-100 transition-all rounded-2xl font-mono text-sm"
                                        placeholder="https://example.com/photo.jpg"
                                        required
                                    />
                                </div>

                                <div className="pt-4">
                                    <button className="w-full btn btn-lg bg-blue-600 hover:bg-blue-700 text-white border-none shadow-lg shadow-blue-200 rounded-2xl normal-case">
                                        Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;