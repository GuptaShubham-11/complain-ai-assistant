import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Complaint {
    id?: number;

    complaintSource: string;
    customerName: string;

    productName: string;
    productStrength: string;
    batchNumber: string;
    manufacturingDate: string;
    expiryDate: string;
    quantityAffected: string;

    complaintType: string;
    complaintDate: string;
    description: string;

    severity: string;
    priority: string;

    summary: string;
    nextActionSuggested: string;
    initialRiskAssessment: string;

    createdAt?: string;
    updatedAt?: string;
}

export interface ComplaintState {
    form: Complaint;

    complaints: Complaint[];

    selectedComplaint: Complaint | null;

    loading: boolean;
    saving: boolean;
    deleting: boolean;

    error: string | null;
}

export const initialComplaint: Complaint = {
    complaintSource: "",
    customerName: "",

    productName: "",
    productStrength: "",
    batchNumber: "",
    manufacturingDate: "",
    expiryDate: "",
    quantityAffected: "",

    complaintType: "",
    complaintDate: "",
    description: "",

    severity: "",
    priority: "",

    summary: "",
    nextActionSuggested: "",
    initialRiskAssessment: "",
};

const initialState: ComplaintState = {
    form: initialComplaint,

    complaints: [],

    selectedComplaint: null,

    loading: false,
    saving: false,
    deleting: false,

    error: null,
};

const complaintSlice = createSlice({
    name: "complaint",

    initialState,

    reducers: {
        updateField(
            state: any,
            action: PayloadAction<{
                name: keyof Complaint;
                value: string;
            }>
        ) {
            state.form[action.payload.name] =
                action.payload.value;
        },

        setForm(
            state,
            action: PayloadAction<Complaint>
        ) {
            state.form = action.payload;
        },

        mergeForm(
            state,
            action: PayloadAction<Partial<Complaint>>
        ) {
            state.form = {
                ...state.form,
                ...action.payload,
            };
        },

        resetForm(state) {
            state.form = initialComplaint;
        },

        setComplaints(
            state,
            action: PayloadAction<Complaint[]>
        ) {
            state.complaints = action.payload;
        },

        addComplaint(
            state,
            action: PayloadAction<Complaint>
        ) {
            state.complaints.unshift(action.payload);
        },

        updateComplaint(
            state,
            action: PayloadAction<Complaint>
        ) {
            state.complaints = state.complaints.map((c) =>
                c.id === action.payload.id
                    ? action.payload
                    : c
            );

            if (
                state.selectedComplaint?.id ===
                action.payload.id
            ) {
                state.selectedComplaint =
                    action.payload;

                state.form = action.payload;
            }
        },

        removeComplaint(
            state,
            action: PayloadAction<number>
        ) {
            state.complaints =
                state.complaints.filter(
                    (c) => c.id !== action.payload
                );

            if (
                state.selectedComplaint?.id ===
                action.payload
            ) {
                state.selectedComplaint = null;
                state.form = initialComplaint;
            }
        },

        selectComplaint(
            state,
            action: PayloadAction<Complaint | null>
        ) {
            state.selectedComplaint =
                action.payload;

            if (action.payload) {
                state.form = action.payload;
            }
        },

        clearSelectedComplaint(state) {
            state.selectedComplaint = null;
        },

        setLoading(
            state,
            action: PayloadAction<boolean>
        ) {
            state.loading = action.payload;
        },

        setSaving(
            state,
            action: PayloadAction<boolean>
        ) {
            state.saving = action.payload;
        },

        setDeleting(
            state,
            action: PayloadAction<boolean>
        ) {
            state.deleting = action.payload;
        },

        setError(
            state,
            action: PayloadAction<string | null>
        ) {
            state.error = action.payload;
        },

        resetComplaintState(state) {
            Object.assign(state, initialState);
        },
    },
});

export const {
    updateField,
    setForm,
    mergeForm,
    resetForm,

    setComplaints,
    addComplaint,
    updateComplaint,
    removeComplaint,

    selectComplaint,
    clearSelectedComplaint,

    setLoading,
    setSaving,
    setDeleting,

    setError,

    resetComplaintState,
} = complaintSlice.actions;

export default complaintSlice.reducer;