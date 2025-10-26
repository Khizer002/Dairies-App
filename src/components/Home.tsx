import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../App/store";
import { useEffect } from "react";
import { fetchDairies } from "../features/Dairy_slice";
import { Link } from "react-router-dom";
import "./Home.css";

type dairyShow = {
  id: number;
  title: string;
  description: string;
  date: string;
};

const Home = () => {
  const { dairies, loading, error } = useSelector(
    (state: RootState) => state.dairy
  );
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    if (dairies.length === 0) {
      dispatch(fetchDairies());
    }
  }, [dispatch]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p className="loading-text">Loading your diaries...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <h3>⚠️ Error Loading Diaries</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title">📖 My Diary</h1>
        <p className="home-subtitle">
          Your personal space to capture thoughts, memories, and daily reflections
        </p>
        <Link to="/addDairy" className="add-new-btn">
          <span>✨</span> Create New Entry
        </Link>
      </div>

      {/* Stats Section */}
      {dairies.length > 0 && (
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-value">{dairies.length}</div>
            <div className="stat-label">Total Entries</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {new Date(dairies[dairies.length - 1]?.date).toLocaleDateString('en-US', { month: 'short' })}
            </div>
            <div className="stat-label">Latest Month</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {Math.ceil((Date.now() - new Date(dairies[0]?.date).getTime()) / (1000 * 60 * 60 * 24))}
            </div>
            <div className="stat-label">Days Journaling</div>
          </div>
        </div>
      )}

      {/* Diary Grid */}
      {dairies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <h2 className="empty-state-title">No Entries Yet</h2>
          <p className="empty-state-text">
            Start your journaling journey by creating your first diary entry!
          </p>
          <Link to="/addDairy" className="add-new-btn">
            <span>✨</span> Create Your First Entry
          </Link>
        </div>
      ) : (
        <div className="diary-grid">
          {dairies.map((dairy: dairyShow, index: number) => (
            <Link
              to={`/dairy/${dairy.id}`}
              key={dairy.id}
              className="diary-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="diary-card-header">
                <span className="dairy-id">#{dairy.id}</span>
                <span className="dairy-date">
                  {new Date(dairy.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <h3 className="dairy-title">{dairy.title}</h3>
              <p className="dairy-description">{dairy.description}</p>
              <div className="dairy-card-footer">
                <span className="read-more">Read More</span>
                <div className="dairy-tags">
                  <span className="dairy-tag">Entry</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;