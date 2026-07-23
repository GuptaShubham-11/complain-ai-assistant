import { useRef } from "react";
import { UploadCloud, X } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { setFile, clearFile } from "../features/complaint/ai-slice";

export const UploadArea = () => {
    const dispatch = useAppDispatch();

    const file = useAppSelector((state) => state.ai.file);
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const selectedFile = e.target.files?.[0];

        if (!selectedFile) return;

        // Only allow PDF
        if (selectedFile.type !== "application/pdf") {
            alert("Please upload a PDF file.");
            return;
        }

        dispatch(setFile(selectedFile));
    };

    const handleRemove = () => {
        dispatch(clearFile());

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <div className="space-y-3">
            <label className="text-sm font-medium">
                Upload Complaint
            </label>

            <input
                ref={inputRef}
                id="pdf-upload"
                type="file"
                accept=".pdf"
                hidden
                onChange={handleFileChange}
            />

            <label
                htmlFor="pdf-upload"
                className="flex h-30 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 transition hover:border-blue-500 hover:bg-blue-50"
            >
                <UploadCloud className="mb-1 h-6 w-6 text-blue-600" />

                <p className="font-medium">
                    {file
                        ? file.name
                        : "Click to upload complaint PDF"}
                </p>
            </label>

            {file && (
                <div className="flex items-center justify-between rounded-lg border bg-gray-50 px-4 py-3">
                    <div>
                        <p className="text-sm font-medium">
                            {file.name}
                        </p>

                        <p className="text-xs text-gray-500">
                            {(file.size / 1024).toFixed(1)} KB
                        </p>
                    </div>

                    <button
                        onClick={handleRemove}
                        className="rounded p-1 text-red-500 hover:bg-red-100"
                    >
                        <X size={18} />
                    </button>
                </div>
            )}
        </div>
    );
};