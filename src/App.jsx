import Header from "./components/Header";
import StatCard from "./components/StatCard";
import Search from "./components/Search";
import JobCard from "./components/JobCard";
import Modal from "./components/Modal";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { fetchApplications, sendApplications } from "./store/job-actions";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    workType: "all",
    sort: "newest",
  });
  const applications = useSelector((state) => state.job.applications);
  const isLoading = useSelector((state) => state.job.isLoading);
  const error = useSelector((state) => state.job.error);
  const changed = useSelector((state) => state.job.changed);

  const dispatch = useDispatch();

  const handleChange = (value) => {
    setSearchQuery(value);
  };

  const handleFilterChange = (name, value) => {
    setFilters((val) => {
      return {
        ...val,
        [name]: value,
      };
    });
  };

  const query = searchQuery.trim().toLowerCase();

  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.company.toLowerCase().includes(query) ||
      app.position.toLowerCase().includes(query);

    const matchesStatus =
      filters.status === "all" || app.status === filters.status;

    const matchesWorkType =
      filters.workType === "all" || app.workType === filters.workType;

    return matchesSearch && matchesStatus && matchesWorkType;
  });

  const sortedApplications = filteredApplications.sort((a, b) => {
    if (filters.sort === "newest") {
      return new Date(b.applicationDate) - new Date(a.applicationDate);
    }

    return new Date(a.applicationDate) - new Date(b.applicationDate);
  });

  useEffect(() => {
    dispatch(fetchApplications());
  }, [dispatch]);

  useEffect(() => {
    if (changed) {
      dispatch(sendApplications(applications));
    }
  }, [applications, dispatch, changed]);

  return (
    <>
      <Header />
      <main className="container">
        <StatCard />

        <Search
          onChange={handleChange}
          onFilterChange={handleFilterChange}
          value={searchQuery}
          filters={filters}
        />

        <section className="job-list">
          {isLoading && <p>Loading applications...</p>}

          {!isLoading && error && <p>{error}</p>}

          {!isLoading && !error && sortedApplications.length === 0 && (
            <p>No applications found.</p>
          )}

          {!isLoading &&
            !error &&
            sortedApplications.map((app) => <JobCard key={app.id} job={app} />)}
        </section>
      </main>

      <Modal />
    </>
  );
}
