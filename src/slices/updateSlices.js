import { createSlice } from "@reduxjs/toolkit";
import {
    getUpdateNotes,
    deleteUpdateNote,
    updateNote,
    deleteCategoryNote,
    fixedNote,
    translateNote

} from "../actions/update";

// Ensure notes are consistently ordered: fixed first, then newest by date
const sortNotes = (notes = []) => {
    return (notes || []).slice().sort((a, b) => {
        const aFixed = Boolean(a?.fixed);
        const bFixed = Boolean(b?.fixed);
        if (aFixed !== bFixed) {
            return aFixed ? -1 : 1;
        }
        const aDate = new Date(a?.createdAt || a?.updatedAt || 0).getTime();
        const bDate = new Date(b?.createdAt || b?.updatedAt || 0).getTime();
        return bDate - aDate; // newest first
    });
};

const updateSlices = createSlice({
    name: "upgrade",
    initialState: {
        note: null,
        notes: [],
        categories: [],
        info: null,
        error: null,
    },
    reducers: {
        setNotes: (state, action) => {
            state.notes = sortNotes(action.payload)
        },
        setNote: (state, action) => {
            state.note = action.payload
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(updateNote.fulfilled, (state, action) => {
                // if (action.payload && action.payload.category && action.payload.category.ref) {
                //     const index = state.categories.findIndex(category => category.ref === action.payload.category.ref)
                //     if (index == -1) {
                //         state.categories.push(action.payload.category)
                //     }
                // }

                console.log('action.payload', action.payload)
                if (action.payload && action.payload.data) {
                    state.note = action.payload.data
                    const index = state.notes.findIndex(note => note._id === action.payload.data._id)

                    console.log('index', index)
                    if (index !== -1) {
                        state.notes[index] = action.payload.data
                    } else {
                        state.notes.push(action.payload.data)
                    }
                    // state.notes.push(action.payload.data)
                    state.notes = sortNotes(state.notes)
                }
            })
            .addCase(updateNote.rejected, (state, action) => {
                state.error = action.payload?.error || "Error al actualizar notas";
            })
            .addCase(getUpdateNotes.fulfilled, (state, action) => {

                if (action.payload && action.payload.notes && action.payload.categories && action.payload.info) {
                    const updatedCategory = [state.categories[0], ...action.payload.notes]
                    state.categories = updatedCategory

                    state.info = action.payload.info
                    state.notes = sortNotes(action.payload.notes)
                } else if (action.payload && action.payload.note) {
                    state.note = action.payload.note
                } else if (action.payload) {
                    state.note = {
                        name: '',
                        description: '',
                        note: '',
                        pr: '',
                        commit: '',
                        status: 300,
                        category: '',
                    }
                }
            })
            .addCase(getUpdateNotes.rejected, (state, action) => {
                state.error = action.payload?.error || "Error al actualizar notas";
            })
            .addCase(deleteUpdateNote.fulfilled, (state, action) => {

                console.log('state.notes', action.payload);
                if (action.payload && action.payload.data.id) {
                    state.notes = state.notes.filter(note => note.id !== action.payload.data.id)
                    state.note = null
                }
            })
            .addCase(deleteUpdateNote.rejected, (state, action) => {
                state.error = action.payload?.error || "Error al actualizar notas";
            })
            .addCase(deleteCategoryNote.fulfilled, (state, action) => {
                if (action.payload && action.payload.data.id) {
                    const index = state.categories.findIndex(category => category._id === action.payload.data.id)
                    if (index !== -1) {
                        state.categories.splice(index, 1)
                    }
                } else if (action.payload && action.payload.data === 'all') {
                    state.categories = []
                    state.notes = []
                }
            })
            .addCase(deleteCategoryNote.rejected, (state, action) => {
                state.error = action.payload?.error || "Error al actualizar notas";
            })
            .addCase(fixedNote.fulfilled, (state, action) => {
                if (action.payload && action.payload.data.id) {
                    const index = state.notes.findIndex(note => note.id === action.payload.data.id)
                    if (index !== -1) {
                        state.notes[index].fixed = action.payload.data.fixed
                        state.notes = sortNotes(state.notes)
                    }
                }
            })
            .addCase(fixedNote.rejected, (state, action) => {
                state.error = action.payload?.error || "Error al actualizar notas";
            })
            .addCase(translateNote.fulfilled, (state, action) => {
                if (action.payload && action.payload.data.id) {
                    const index = state.notes.findIndex(note => note.id === action.payload.data.id)
                    if (index !== -1) {
                        state.notes[index].translate = true
                    }

                    if (state.note) {
                        state.note.translate = true
                    }
                }
            })
            .addCase(translateNote.rejected, (state, action) => {
                state.error = action.payload?.error || "Error al actualizar notas";
            })
    },
});

export const {
    setNotes,
    setNote,
} = updateSlices.actions;

export default updateSlices.reducer;
