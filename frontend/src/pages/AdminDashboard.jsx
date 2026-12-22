import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import StatCard from "../components/dashboard/StatCard";

import {
    ClipboardDocumentListIcon,
    ClockIcon,
    CheckCircleIcon,
    UsersIcon,
    MegaphoneIcon,
    ArrowPathIcon,
    DocumentTextIcon
} from "@heroicons/react/24/outline";

const PRIORITY_ORDER = [
    "critical",
    "high",
    "medium",
    "low"
];

const PRIORITY_BADGES = {
    critical: "bg-red-100 text-red-700",
    high: "bg-orange-100 text-orange-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-green-100 text-green-700"
};

function formatLabel(value) {
    return value
        ? value
              .replace("_", " ")
              .replace(/\b\w/g, (char) => char.toUpperCase())
        : "Unavailable";
}

function AdminDashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);
    const [aiComplaints, setAiComplaints] = useState([]);
    const [loading, setLoading] = useState(true);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [noticeLoading, setNoticeLoading] = useState(false);

    const hour = new Date().getHours();

    const greeting =
        hour < 12
            ? "Good Morning ☀️"
            : hour < 18
            ? "Good Afternoon 🌤️"
            : "Good Evening 🌙";

    const criticalAiCount = aiComplaints.filter(
        (complaint) =>
            complaint.aiAnalysis.priority === "critical"
    ).length;

    const highAiCount = aiComplaints.filter(
        (complaint) =>
            complaint.aiAnalysis.priority === "high"
    ).length;

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                const headers = {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                };

                const [dashboardResponse, complaintsResponse] =
                    await Promise.all([
                        api.get(
                            "/dashboard",
                            headers
                        ),
                        api.get(
                            "/complaints",
                            headers
                        ).catch(() => ({
                            data: []
                        }))
                    ]);

                setDashboard(
                    dashboardResponse.data
                );

                setAiComplaints(
                    (complaintsResponse.data || [])
                        .filter(
                            (complaint) =>
                                complaint.aiAnalysis
                        )
                        .sort(
                            (a, b) =>
                                PRIORITY_ORDER.indexOf(
                                    a.aiAnalysis.priority
                                ) -
                                PRIORITY_ORDER.indexOf(
                                    b.aiAnalysis.priority
                                )
                        )
                );

            } catch (error) {

                console.log(error);

            } finally {

                setLoading(false);

            }

        };

        fetchDashboard();

    }, []);

    const handleCreateNotice = async () => {

        if (
            !title.trim() ||
            !description.trim()
        ) {

            setMessage("");

            setError(
                "All fields are required."
            );

            return;

        }

        try {

            setNoticeLoading(true);

            setError("");

            const token =
                localStorage.getItem("token");

            await api.post(

                "/notices",

                {
                    title,
                    description
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );

            setMessage(
                "Notice Created Successfully"
            );

            setTitle("");

            setDescription("");

        } catch (error) {

            setMessage("");

            setError(

                error.response?.data?.message ||

                "Something went wrong"

            );

        } finally {

            setNoticeLoading(false);

        }

    };

    if (loading) {

        return (

            <div className="flex justify-center items-center h-64">

                <p className="text-xl font-semibold text-gray-500">

                    Loading Dashboard...

                </p>

            </div>

        );

    }

    return (

        <div>

            {/* Welcome Banner */}

            <div
                className="
                    bg-gradient-to-r
                    from-blue-600
                    to-indigo-700
                    rounded-2xl
                    p-8
                    text-white
                    mb-8
                "
            >

                <h1 className="text-4xl font-bold">

                    {greeting}

                </h1>

                <p className="mt-3 text-blue-100">

                    Hostel is operating normally.

                    {

                        dashboard.pendingComplaints > 0

                            ? ` ${dashboard.pendingComplaints} complaint(s) need attention.`

                            : " No pending complaints."

                    }

                </p>

            </div>

            {/* Dashboard Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">

                <StatCard
                    title="Total Complaints"
                    value={dashboard.totalComplaints}
                    color="bg-blue-600"
                    icon={
                        <ClipboardDocumentListIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="Pending"
                    value={dashboard.pendingComplaints}
                    color="bg-yellow-500"
                    icon={
                        <ClockIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="Resolved"
                    value={dashboard.resolvedComplaints}
                    color="bg-green-600"
                    icon={
                        <CheckCircleIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="In Progress"
                    value={dashboard.inProgressComplaints}
                    color="bg-orange-500"
                    icon={
                        <ArrowPathIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="Students"
                    value={dashboard.totalStudents}
                    color="bg-purple-600"
                    icon={
                        <UsersIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="Notices"
                    value={dashboard.totalNotices}
                    color="bg-pink-600"
                    icon={
                        <MegaphoneIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="Critical AI Priority"
                    value={criticalAiCount}
                    color="bg-red-600"
                    icon={
                        <ClipboardDocumentListIcon className="w-7 h-7" />
                    }
                />

                <StatCard
                    title="High AI Priority"
                    value={highAiCount}
                    color="bg-orange-500"
                    icon={
                        <ClipboardDocumentListIcon className="w-7 h-7" />
                    }
                />

            </div>

            <div className="bg-white rounded-2xl shadow-md p-8 mb-10">
                <div className="flex justify-between items-center mb-5">
                    <h2 className="text-2xl font-semibold text-gray-800">
                        AI Complaint Triage
                    </h2>

                    <button
                        onClick={() =>
                            navigate("/complaints")
                        }
                        className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                        View All Complaints
                    </button>
                </div>

                {aiComplaints.length === 0 ? (
                    <p className="text-gray-500">
                        No AI-classified complaints yet.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {aiComplaints.slice(0, 8).map(
                            (complaint) => (
                                <div
                                    key={complaint._id}
                                    className="
                                        flex
                                        flex-wrap
                                        items-center
                                        justify-between
                                        gap-3
                                        border
                                        border-gray-200
                                        rounded-xl
                                        p-4
                                    "
                                >
                                    <div>
                                        <p className="font-semibold text-gray-800">
                                            {complaint.title}
                                        </p>

                                        {complaint.aiAnalysis
                                            .summary && (
                                            <p className="text-sm text-gray-500 mt-1">
                                                {
                                                    complaint
                                                        .aiAnalysis
                                                        .summary
                                                }
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
                                            {formatLabel(
                                                complaint
                                                    .aiAnalysis
                                                    .category
                                            )}
                                        </span>

                                        <span
                                            className={`
                                                px-3
                                                py-1
                                                rounded-full
                                                text-xs
                                                font-medium
                                                ${
                                                    PRIORITY_BADGES[
                                                        complaint
                                                            .aiAnalysis
                                                            .priority
                                                    ] ||
                                                    "bg-gray-100 text-gray-700"
                                                }
                                            `}
                                        >
                                            {formatLabel(
                                                complaint
                                                    .aiAnalysis
                                                    .priority
                                            )}
                                        </span>

                                        {complaint.aiAnalysis
                                            .source ===
                                            "manual" && (
                                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                                                Overridden
                                            </span>
                                        )}
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>

            {/* Quick Actions */}

            <div className="mb-10">

                <h2 className="text-2xl font-semibold mb-5">

                    Quick Actions

                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                    <button

                        onClick={() =>

                            document
                                .getElementById("notice-form")
                                .scrollIntoView({

                                    behavior: "smooth"

                                })

                        }

                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            text-white
                            rounded-xl
                            p-5
                            transition-all
                            duration-300
                            flex
                            flex-col
                            items-center
                            gap-3
                        "

                    >

                        <MegaphoneIcon className="w-8 h-8" />

                        Create Notice

                    </button>

                    <button

                        onClick={() =>

                            navigate("/complaints")

                        }

                        className="
                            bg-green-600
                            hover:bg-green-700
                            text-white
                            rounded-xl
                            p-5
                            transition-all
                            duration-300
                            flex
                            flex-col
                            items-center
                            gap-3
                        "

                    >

                        <ClipboardDocumentListIcon className="w-8 h-8" />

                        View Complaints

                    </button>

                    <button

                        onClick={() =>

                            navigate("/notices")

                        }

                        className="
                            bg-purple-600
                            hover:bg-purple-700
                            text-white
                            rounded-xl
                            p-5
                            transition-all
                            duration-300
                            flex
                            flex-col
                            items-center
                            gap-3
                        "

                    >

                        <DocumentTextIcon className="w-8 h-8" />

                        View Notices

                    </button>

                </div>

            </div>

            {/* Messages */}

            {

                message && (

                    <div className="mb-4 p-4 rounded-xl bg-green-100 text-green-700">

                        {message}

                    </div>

                )

            }

            {

                error && (

                    <div className="mb-6 p-4 rounded-xl bg-red-100 text-red-700">

                        {error}

                    </div>

                )

            }

                        {/* Create Notice */}

            <div
                id="notice-form"
                className="bg-white rounded-2xl shadow-md p-8"
            >

                <h2 className="text-2xl font-semibold text-gray-800 mb-6">

                    Create New Notice

                </h2>

                <div className="space-y-5">

                    <div>

                        <label className="block text-gray-700 font-medium mb-2">

                            Notice Title

                        </label>

                        <input

                            type="text"

                            placeholder="Enter notice title"

                            value={title}

                            onChange={(e) =>
                                setTitle(e.target.value)
                            }

                            className="
                                w-full
                                border
                                border-gray-300
                                rounded-xl
                                p-3
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                                focus:border-blue-500
                            "

                        />

                    </div>

                    <div>

                        <label className="block text-gray-700 font-medium mb-2">

                            Description

                        </label>

                        <textarea

                            rows="5"

                            placeholder="Enter notice description..."

                            value={description}

                            onChange={(e) =>
                                setDescription(e.target.value)
                            }

                            className="
                                w-full
                                border
                                border-gray-300
                                rounded-xl
                                p-3
                                outline-none
                                focus:ring-2
                                focus:ring-blue-500
                                focus:border-blue-500
                            "

                        />

                    </div>

                    <button

                        onClick={handleCreateNotice}

                        disabled={noticeLoading}

                        className="
                            bg-blue-600
                            hover:bg-blue-700
                            disabled:bg-gray-400
                            disabled:cursor-not-allowed
                            text-white
                            px-8
                            py-3
                            rounded-xl
                            font-semibold
                            transition-all
                            duration-300
                        "

                    >

                        {

                            noticeLoading

                                ? "Creating..."

                                : "Create Notice"

                        }

                    </button>

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;