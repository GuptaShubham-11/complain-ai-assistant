import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ChatMessage {
    id: string;
    role: "user" | "assistant";
    content: string;
    createdAt: string;
}

export type AIStatus =
    | "idle"
    | "uploading"
    | "extracting"
    | "analyzing"
    | "completed"
    | "error";

export interface AIState {
    file: File | null;

    messages: ChatMessage[];

    loading: boolean;

    progress: number;

    status: AIStatus;

    error: string | null;
}

const initialState: AIState = {
    file: null,

    messages: [
        {
            id: crypto.randomUUID(),
            role: "assistant",
            content:
                "Hello! Upload a complaint PDF, type a complaint, or do both. I'll extract the information and populate the complaint form.",
            createdAt: new Date().toISOString(),
        },
    ],

    loading: false,

    progress: 0,

    status: "idle",

    error: null,
};

const aiSlice = createSlice({
    name: "ai",

    initialState,

    reducers: {
        setFile(
            state,
            action: PayloadAction<File | null>
        ) {
            state.file = action.payload;
        },

        clearFile(state) {
            state.file = null;
        },

        addMessage(
            state,
            action: PayloadAction<ChatMessage>
        ) {
            state.messages.push(action.payload);
        },

        setMessages(
            state,
            action: PayloadAction<ChatMessage[]>
        ) {
            state.messages = action.payload;
        },

        clearMessages(state) {
            state.messages = [];
        },

        setLoading(
            state,
            action: PayloadAction<boolean>
        ) {
            state.loading = action.payload;
        },

        setProgress(
            state,
            action: PayloadAction<number>
        ) {
            state.progress = action.payload;
        },

        setStatus(
            state,
            action: PayloadAction<AIStatus>
        ) {
            state.status = action.payload;
        },

        setError(
            state,
            action: PayloadAction<string | null>
        ) {
            state.error = action.payload;
        },

        resetAI(state) {
            Object.assign(state, initialState);
        },
    },
});

export const {
    setFile,
    clearFile,

    addMessage,
    setMessages,
    clearMessages,

    setLoading,
    setProgress,
    setStatus,

    setError,

    resetAI,
} = aiSlice.actions;

export default aiSlice.reducer;