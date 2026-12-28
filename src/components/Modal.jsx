import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { uiActions } from "../store/ui-slice";
import { jobActions } from "../store/job-slice";

export default function Modal() {
  const dialog = useRef();
  const dispatch = useDispatch();
  const isModalOpen = useSelector((state) => state.ui.showModal);
  const editingId = useSelector((state) => state.job.editingId);
  const applications = useSelector((state) => state.job.applications);
  const editingApp = applications.find((app) => app.id === editingId);

  useEffect(() => {
    const ref = dialog.current;
    if (isModalOpen) {
      ref.showModal();
    } else {
      ref.close();
    }
  }, [isModalOpen]);

  const handleClose = () => {
    dispatch(uiActions.closeModal());
    dispatch(jobActions.editApplication(null));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const fd = new FormData(event.currentTarget);
    const data = Object.fromEntries(fd.entries());

    if (editingApp) {
      dispatch(
        jobActions.updateApplication({
          ...data,
          id: editingApp.id,
        }),
      );
    } else {
      dispatch(
        jobActions.addApplication({
          ...data,
          id: crypto.randomUUID(),
        }),
      );
    }

    event.currentTarget.reset();

    dispatch(uiActions.closeModal());
  };

  return (
    <dialog ref={dialog} className="job-modal" onClose={handleClose}>
      <div className="modal-header">
        <h2>{editingApp ? "Edit Application" : "Add Application"}</h2>

        <button
          type="button"
          className="btn-close"
          aria-label="Close modal"
          onClick={handleClose}
        >
          ×
        </button>
      </div>

      <form
        key={`${isModalOpen}-${editingId}`}
        onSubmit={handleSubmit}
        className="job-form"
      >
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="company">Company</label>

            <input
              id="company"
              name="company"
              type="text"
              placeholder="e.g. Google"
              defaultValue={editingApp?.company ?? ""}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="position">Position</label>

            <input
              id="position"
              name="position"
              type="text"
              placeholder="Frontend Developer"
              defaultValue={editingApp?.position ?? ""}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>

            <input
              id="location"
              name="location"
              type="text"
              placeholder="Istanbul"
              defaultValue={editingApp?.location ?? ""}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="workType">Work Type</label>

            <select
              id="workType"
              name="workType"
              defaultValue={editingApp?.workType ?? "remote"}
            >
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
              <option value="onsite">On-site</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="applicationDate">Application Date</label>

            <input
              id="applicationDate"
              name="applicationDate"
              type="date"
              defaultValue={editingApp?.applicationDate ?? ""}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>

            <select
              id="status"
              name="status"
              defaultValue={editingApp?.status ?? "applied"}
            >
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label htmlFor="jobUrl">Job URL</label>

            <input
              id="jobUrl"
              name="jobUrl"
              type="url"
              placeholder="https://..."
              defaultValue={editingApp?.jobUrl ?? ""}
            />
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn-secondary" onClick={handleClose}>
            Cancel
          </button>

          <button type="submit" className="btn-primary">
            {editingApp ? "Save Changes" : "Add Application"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
