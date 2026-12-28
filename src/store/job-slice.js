import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
  name: "job",
  initialState: {
    applications: [],
    editingId: null,
    isLoading: false,
    isLoaded: false,
    error: null,
    changed: false,
  },
  reducers: {
    addApplication(state, action) {
      const newApp = action.payload;
      state.applications.push(newApp);
      state.changed = true;
    },
    removeApplication(state, action) {
      const appId = action.payload;
      state.changed = true;

      state.applications = state.applications.filter((app) => app.id !== appId);
    },
    editApplication(state, action) {
      state.editingId = action.payload;
    },
    updateApplication(state, action) {
      const newApp = action.payload;

      const newAppIndex = state.applications.findIndex(
        (app) => app.id === newApp.id,
      );

      if (newAppIndex > -1) {
        state.applications[newAppIndex] = newApp;
        state.changed = true;
      }
    },
    setApplications(state, action) {
      state.applications = action.payload;
      state.changed = false;
      state.isLoaded = true;
    },
    setLoading(state, action) {
      state.isLoading = action.payload;
    },
    setError(state, action) {
      state.error = action.payload;
    },
  },
});

export const jobActions = jobSlice.actions;

export default jobSlice;
