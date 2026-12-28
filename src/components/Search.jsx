export default function Search({ onChange, value, onFilterChange, filters }) {
  return (
    <section className="job-filters">
      <h2>My Applications</h2>

      <div className="filter-controls">
        <input
          type="search"
          name="search"
          placeholder="Search applications..."
          onChange={(event) => onChange(event.target.value)}
          value={value}
        />

        <select
          name="status"
          aria-label="Filter by status"
          value={filters.status}
          onChange={(event) =>
            onFilterChange(event.target.name, event.target.value)
          }
        >
          <option value="all">All Statuses</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>

        <select
          name="workType"
          aria-label="Filter by work type"
          value={filters.workType}
          onChange={(event) =>
            onFilterChange(event.target.name, event.target.value)
          }
        >
          <option value="all">All Work Types</option>
          <option value="remote">Remote</option>
          <option value="hybrid">Hybrid</option>
          <option value="onsite">On-site</option>
        </select>

        <select
          name="sort"
          aria-label="Sort applications"
          value={filters.sort}
          onChange={(event) =>
            onFilterChange(event.target.name, event.target.value)
          }
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>
    </section>
  );
}
