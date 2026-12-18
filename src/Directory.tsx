import { catalogue, type Role } from "./data";

type Props = {
  role: Role;
  query: string;
  browse: (role: Role) => void;
  setQuery: (query: string) => void;
};
const roles = Object.keys(catalogue) as Role[];
export function Directory({ role, query, browse, setQuery }: Props) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const searching = terms.length > 0;
  const results = (searching ? roles : [role])
    .map((app) => {
      const sections = catalogue[app]
        .map(([icon, title, ...actions]) => {
          const matches = actions.filter((action) => {
            const text = [app, title, action].join(" ").toLowerCase();
            return terms.every((term) => text.includes(term));
          });
          if (!matches.length) return null;
          return (
            <div key={title}>
              <h3>
                <svg aria-hidden="true">
                  <use href={"#" + icon} />
                </svg>
                {title}
              </h3>
              <ul>
                {matches.map((action) => (
                  <li key={action}>
                    <svg aria-hidden="true">
                      <use href="#check" />
                    </svg>
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          );
        })
        .filter(Boolean);
      if (!sections.length) return null;
      return (
        <div key={app}>
          {searching && <p className="result-role">{app}</p>}
          <div className="groups">{sections}</div>
        </div>
      );
    })
    .filter(Boolean);
  return (
    <section
      className="wrap section directory"
      id="directory"
      aria-labelledby="directory-title"
    >
      <h2 id="directory-title">
        Inside <em>each app.</em>
      </h2>
      <div className="tools">
        <div className="filters" role="group" aria-label="Browse by app">
          {roles.map((app) => (
            <button
              key={app}
              aria-pressed={!searching && role === app}
              onClick={() => browse(app)}
            >
              {app}
            </button>
          ))}
        </div>
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Search features across all apps"
            placeholder="Search all apps"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>
      <div id="results" aria-live="polite">
        {results.length ? (
          results
        ) : (
          <p>No matching features. Try “QR”, “calls” or “invoices”.</p>
        )}
      </div>
    </section>
  );
}
