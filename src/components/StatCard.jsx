import { useSelector } from "react-redux";

export default function StatCard() {
  const applications = useSelector((state) => state.job.applications);
  const total = applications.length;
  const appliedLength = applications.filter(
    (item) => item.status === "applied",
  ).length;
  const interviewLength = applications.filter(
    (item) => item.status === "interview",
  ).length;
  const offerLength = applications.filter(
    (item) => item.status === "offer",
  ).length;
  const rejectedLength = applications.filter(
    (item) => item.status === "rejected",
  ).length;
  return (
    <section className="statistics">
      <div className="stat-card total">
        <span>Total Applications</span>
        <h2>{total}</h2>
      </div>

      <div className="stat-card applied">
        <span>Applied</span>
        <h2>{appliedLength}</h2>
      </div>

      <div className="stat-card interview">
        <span>Interview</span>
        <h2>{interviewLength}</h2>
      </div>

      <div className="stat-card offer">
        <span>Offers</span>
        <h2>{offerLength}</h2>
      </div>

      <div className="stat-card rejected">
        <span>Rejected</span>
        <h2>{rejectedLength}</h2>
      </div>
    </section>
  );
}
