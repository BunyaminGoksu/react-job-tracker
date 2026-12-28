import { jobActions } from "./job-slice";

export const fetchApplications = () => {
  return async (dispatch) => {
    dispatch(jobActions.setLoading(true));
    dispatch(jobActions.setError(null));

    try {
      const response = await fetch(
        "https://job-tracker-6b02f-default-rtdb.europe-west1.firebasedatabase.app/applications.json",
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = await response.json();
      dispatch(jobActions.setApplications(data !== null ? data : []));
    } catch (error) {
      dispatch(jobActions.setError(error.message));
    } finally {
      dispatch(jobActions.setLoading(false));
    }
  };
};

export const sendApplications = (job) => {
  return async (dispatch) => {
    dispatch(jobActions.setLoading(true));
    dispatch(jobActions.setError(null));
    try {
      const response = await fetch(
        "https://job-tracker-6b02f-default-rtdb.europe-west1.firebasedatabase.app/applications.json",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(job),
        },
      );

      if (!response.ok) {
        throw new Error("Something went wrong");
      }
    } catch (error) {
      dispatch(jobActions.setError(error.message));
    } finally {
      dispatch(jobActions.setLoading(false));
    }
  };
};
