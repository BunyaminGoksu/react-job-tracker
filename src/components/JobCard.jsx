import { useDispatch } from "react-redux";
import { jobActions } from "../store/job-slice";
import { uiActions } from "../store/ui-slice";

export default function JobCard({ job }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(jobActions.removeApplication(job.id));
  };

  const handleEdit = () => {
    dispatch(uiActions.openModal());
    dispatch(jobActions.editApplication(job.id));
  };

  return (
    <article className="job-card">
      <div className="job-card-header">
        <div className="company-avatar">
          {job.company.charAt(0).toUpperCase()}
        </div>

        <div className="job-info">
          <h3>{job.position}</h3>
          <p>
            {job.company} · {job.location}
          </p>
        </div>

        <span className={`status ${job.status}`}>{job.status}</span>
      </div>

      <div className="job-card-details">
        <span>{job.workType}</span>

        <time dateTime={job.applicationDate}>{job.applicationDate}</time>
      </div>

      <div className="job-card-actions">
        {job.jobUrl && (
          <a href={job.jobUrl} target="_blank" rel="noopener noreferrer">
            View Job
          </a>
        )}

        <button type="button" className="btn-edit" onClick={handleEdit}>
          Edit
        </button>

        <button type="button" className="btn-delete" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}
