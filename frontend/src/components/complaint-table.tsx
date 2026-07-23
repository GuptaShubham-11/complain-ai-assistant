import { Trash2, PackageOpen } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { useEffect } from "react";
import { setLoading } from "../features/complaint/ai-slice";
import { removeComplaint, setComplaints } from "../features/complaint/complaint-slice";
import axios from "axios";


export default function ComplaintTable() {
    const dispatch = useAppDispatch();
    const complaints = useAppSelector(
        (state) => state.complaint.complaints
    );

    const { loading } = useAppSelector((state) => state.complaint);

    useEffect(() => {
        const loadComplaints = async () => {
            try {
                setLoading(true);
                const response = await axios.get("http://localhost:8000/complaints/");
                dispatch(setComplaints(response.data));
            } finally {
                setLoading(false);
            }
        };

        loadComplaints();
    }, [dispatch]);

    const handleDelete = async (id: number) => {
        await axios.delete(`http://localhost:8000/complaints/${id}`);
        dispatch(removeComplaint(id));
    };

    if (loading) {
        return (
            <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
                Loading complaints...
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm w-full">
            <div className="border-b px-6 py-4">
                <h2 className="text-lg font-semibold">
                    Complaint List
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    {complaints.length} complaint(s)
                </p>
            </div>

            {/* Desktop */}

            <div className="hidden overflow-x-auto lg:block">
                <table className="min-w-full">
                    <thead className="bg-gray-50">
                        <tr className="text-left text-sm font-semibold text-gray-700">
                            <th className="px-5 py-3">Product</th>
                            <th className="px-5 py-3">Customer</th>
                            <th className="px-5 py-3">Complaint</th>
                            <th className="px-5 py-3">Severity</th>
                            <th className="px-5 py-3">Date</th>
                            <th className="px-5 py-3 text-right">
                                Actions
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {complaints.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={6}
                                    className="py-12 text-center text-gray-500"
                                >
                                    No complaints found.
                                </td>
                            </tr>
                        ) : (
                            complaints.map((complaint) => (
                                <tr
                                    key={complaint.id}
                                    className="border-t hover:bg-gray-50"
                                >
                                    <td className="px-5 py-4">
                                        {complaint.productName}
                                    </td>

                                    <td className="px-5 py-4">
                                        {complaint.customerName}
                                    </td>

                                    <td className="px-5 py-4">
                                        {complaint.complaintType}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${complaint.severity === "High"
                                                ? "bg-red-100 text-red-700"
                                                : complaint.severity ===
                                                    "Medium"
                                                    ? "bg-yellow-100 text-yellow-700"
                                                    : "bg-green-100 text-green-700"
                                                }`}
                                        >
                                            {complaint.severity || "-"}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        {complaint.complaintDate}
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() =>
                                                    handleDelete(
                                                        complaint.id!
                                                    )
                                                }
                                                className="rounded-md border p-2 text-red-600 transition hover:bg-red-50"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}

            <div className="space-y-4 p-4 lg:hidden">
                {complaints.length === 0 ? (
                    <div className="py-10 text-center text-gray-500">
                        No complaints found.
                    </div>
                ) : (
                    complaints.map((complaint) => (
                        <div
                            key={complaint.id}
                            className="rounded-xl border p-4"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="font-semibold">
                                        {complaint.productName}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {complaint.customerName}
                                    </p>
                                </div>

                                <PackageOpen
                                    size={20}
                                    className="text-gray-400"
                                />
                            </div>

                            <div className="mt-4 space-y-2 text-sm">
                                <div>
                                    <span className="font-medium">
                                        Complaint:
                                    </span>{" "}
                                    {complaint.complaintType}
                                </div>

                                <div>
                                    <span className="font-medium">
                                        Severity:
                                    </span>{" "}
                                    {complaint.severity}
                                </div>

                                <div>
                                    <span className="font-medium">
                                        Date:
                                    </span>{" "}
                                    {complaint.complaintDate}
                                </div>
                            </div>

                            <div className="mt-5 flex gap-3">
                                <button
                                    onClick={() =>
                                        handleDelete(complaint.id!)
                                    }
                                    className="flex-1 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}