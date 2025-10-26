import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";
import { type RootState } from "../App/store";
import { remove } from "../features/Dairy_slice";
import "./Dairy.css";

const Dairy = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const finded_dairy = useSelector((state: RootState) =>
    state.dairy.dairies.find((d) => d.id === Number(id))
  );

  if (!finded_dairy) {
    return (
      <div className="error">
        <h3>⚠️ Diary Not Found</h3>
        <p>The diary entry you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Go Back Home
        </Link>
      </div>
    );
  }

  const handle_Update = () => {
    navigate(`/edit/${finded_dairy.id}`);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this diary entry? This action cannot be undone.")) {
      dispatch(remove(finded_dairy.id));
      navigate("/");
    }
  };

  return (
    <div className="dairy-detail-page">
      <div className="dairy-detail-container">
        <Link to="/" className="back-button">
          Back to All Entries
        </Link>

        <div className="dairy-detail-card">
          <div className="dairy-detail-header">
            <div className="dairy-meta">
              <span className="dairy-id-badge">Entry {finded_dairy.id}</span>
              <span className="dairy-date-badge">
                {new Date(finded_dairy.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>

            <h1 className="dairy-detail-title">{finded_dairy.title}</h1>

            <div className="dairy-detail-description">
              {finded_dairy.description}
            </div>
          </div>

          <div className="dairy-detail-content">
            <p className="content-label">📝 Full Entry</p>
            <div className="dairy-detail-text">{finded_dairy.detail}</div>
          </div>

          <div className="dairy-actions">
            <button onClick={handle_Update} className="action-btn edit-btn">
              <span>✏️</span> Edit Entry
            </button>
            <button onClick={handleDelete} className="action-btn delete-btn">
              <span>🗑️</span> Delete Entry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dairy;