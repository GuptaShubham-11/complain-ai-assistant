import React from "react";
import { RotateCcw, Save } from "lucide-react";

import { AIAssistant } from "./ai-assitant";
import { FormInput } from "./form-input";
import { FormTextarea } from "./form-textarea";
import { Section } from "./section";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
    addComplaint,
    resetForm,
    setSaving,
    updateField,
} from "../features/complaint/complaint-slice";
import axios from "axios";

export const ComplaintForm = () => {
    const dispatch = useAppDispatch();

    const formData = useAppSelector(
        (state) => state.complaint.form
    );

    const { saving, loading } = useAppSelector((state) => state.complaint);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement
        >
    ) => {
        dispatch(
            updateField({
                name: e.target.name as keyof typeof formData,
                value: e.target.value,
            })
        );
    };

    const handleReset = () => dispatch(resetForm());

    const handleSubmit = async () => {
        dispatch(setSaving(true));
        try {
            const response = await axios.post("http://localhost:8000/complaints/", formData);
            dispatch(addComplaint(response.data));
        } catch (err) {
            console.error(err);
        } finally{
            dispatch(setSaving(false));
        }
    };

    return (
        <div className="mx-auto max-w-screen-2xl px-4 py-6 lg:px-8">

            {/* Page Header */}

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Complaint Management
                </h1>

                <p className="mt-2 text-gray-500">
                    Create and manage pharmaceutical customer complaints with AI assistance.
                </p>
            </div>

            {/* Responsive 60 : 40 Layout */}

            <div
                className="
                    grid
                    grid-cols-1
                    gap-6

                    lg:grid-cols-[minmax(0,3fr)_minmax(360px,2fr)]
                "
            >

                {/* LEFT */}

                <div className="min-w-0">

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-8">

                        {/* Header */}

                        <div className="mb-8 flex flex-col gap-4 border-b pb-6 lg:flex-row lg:items-center lg:justify-between">

                            <div>
                                <h2 className="text-2xl font-semibold">
                                    Log Customer Complaint
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    API & FDF Quality Assurance Module
                                </p>
                            </div>

                            <span className="w-fit rounded-full bg-yellow-100 px-4 py-2 text-sm font-medium text-yellow-700">
                                Pending Triage
                            </span>

                        </div>

                        {/* Origin */}

                        <Section title="1. Origin & Customer Details">

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <FormInput
                                    label="Complaint Source"
                                    name="complaintSource"
                                    value={formData.complaintSource}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Customer Name"
                                    name="customerName"
                                    value={formData.customerName}
                                    onChange={handleChange}
                                />

                            </div>

                        </Section>

                        {/* Product */}

                        <Section title="2. Product & Batch Identification">

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <FormInput
                                    label="Product Name"
                                    name="productName"
                                    value={formData.productName}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Product Strength"
                                    name="productStrength"
                                    value={formData.productStrength}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Batch Number"
                                    name="batchNumber"
                                    value={formData.batchNumber}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Manufacturing Date"
                                    name="manufacturingDate"
                                    value={formData.manufacturingDate}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Expiry Date"
                                    name="expiryDate"
                                    value={formData.expiryDate}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Quantity Affected"
                                    name="quantityAffected"
                                    value={formData.quantityAffected}
                                    onChange={handleChange}
                                />

                            </div>

                        </Section>

                        {/* Complaint */}

                        <Section title="3. Complaint Details">

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <FormInput
                                    label="Complaint Type"
                                    name="complaintType"
                                    value={formData.complaintType}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Complaint Date"
                                    name="complaintDate"
                                    value={formData.complaintDate}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mt-5">

                                <FormTextarea
                                    label="Complaint Description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                />

                            </div>

                        </Section>

                        {/* Assessment */}

                        <Section title="4. Initial Assessment">

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <FormInput
                                    label="Severity"
                                    name="severity"
                                    value={formData.severity}
                                    onChange={handleChange}
                                />

                                <FormInput
                                    label="Priority"
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                />

                            </div>

                        </Section>

                        {/* AI */}

                        <Section title="5. AI Assessment">

                            {formData.initialRiskAssessment ||
                                formData.nextActionSuggested ? (

                                <div className="space-y-5">

                                    <FormTextarea
                                        label="Initial Risk Assessment"
                                        name="initialRiskAssessment"
                                        value={formData.initialRiskAssessment}
                                        onChange={handleChange}
                                    />

                                    <FormTextarea
                                        label="Suggested Next Action"
                                        name="nextActionSuggested"
                                        value={formData.nextActionSuggested}
                                        onChange={handleChange}
                                    />

                                </div>

                            ) : (

                                <div className="rounded-xl border border-dashed border-blue-300 bg-blue-50 p-6">

                                    <h3 className="font-semibold text-blue-700">
                                        AI Assessment Pending
                                    </h3>

                                    <p className="mt-2 text-sm text-blue-600">
                                        Upload a complaint document or describe the issue in the AI Assistant.
                                    </p>

                                </div>

                            )}

                        </Section>

                        {/* Buttons */}

                        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-end">

                            <button
                                onClick={handleReset}
                                className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 px-5 py-3 transition hover:bg-gray-100 sm:w-auto"
                            >
                                <RotateCcw size={18} />
                                Reset
                            </button>

                            <button
                                onClick={handleSubmit}
                                disabled={loading || saving}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 sm:w-auto"
                            >
                                <Save size={18} />
                                Save Complaint
                            </button>

                        </div>

                    </div>

                </div>

                {/* RIGHT */}

                <div className="min-w-0 lg:sticky lg:top-6 lg:self-start">

                    <AIAssistant />

                </div>

            </div>

        </div>
    );
}