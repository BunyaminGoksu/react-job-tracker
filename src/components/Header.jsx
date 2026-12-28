import { useDispatch, useSelector } from "react-redux";
import { uiActions } from "../store/ui-slice";

export default function Header() {
  const dispatch = useDispatch();
  const isLoaded = useSelector((state) => state.job.isLoaded);

  function handleClick() {
    dispatch(uiActions.openModal());
  }
  return (
    <header className="header">
      <div className="header-content">
        <div>
          <h1>Job Tracker</h1>
          <p>Manage your job applications</p>
        </div>

        <button
          className="btn-primary"
          type="button"
          onClick={handleClick}
          disabled={!isLoaded}
        >
          + Add Application
        </button>
      </div>
    </header>
  );
}
