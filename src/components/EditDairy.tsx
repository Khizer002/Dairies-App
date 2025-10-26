import { useDispatch, useSelector } from "react-redux";
import { type AppDispatch, type RootState } from "../App/store";
import { useNavigate, useParams, Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import { update } from "../features/Dairy_slice";
import "./EditDairy.css";

const EditDairy = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const dairy = useSelector((state: RootState) =>
    state.dairy.dairies.find((d) => d.id === Number(id))
  );

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [detail, setDetail] = useState("");

  // Fix: Initialize form with existing dairy data
  useEffect(() => {
    if (dairy) {
      setTitle(dairy.title);
      setDescription(dairy.description);
      setDetail(dairy.detail);
    }
  }, [dairy]);

  if (!dairy) {
    return (
      <div className="error">
        <h3>⚠️ Diary Not Found</h3>
        <p>The diary entry you're trying to edit doesn't exist.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Go Back Home
        </Link>
      </div>
    );
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    
    dispatch(
      update({
        id: dairy.id,
        title,
        description,
        detail,
        date: new Date().toISOString().split("T")[0],
      })
    );
    
    navigate(`/dairy/${dairy.id}`);
  };

  return (
    <div className="edit-dairy-page">
      <div className="edit-dairy-container">
        <div className="edit-header">
          <div className="edit-icon">⚙️</div>
          <h1 className="edit-title">Edit Diary Entry</h1>
          <p className="edit-subtitle">
            Update your thoughts and reflections
          </p>
        </div>

        <div className="edit-form-card">
          <div className="form-progress">
            <div className="progress-step completed">
              <span>Title</span>
            </div>
            <div className="progress-step completed">
              <span>Description</span>
            </div>
            <div className="progress-step active">
              <span>Details</span>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="edit-form">
            <div className="form-section">
              <h3 className="section-title">Basic Information</h3>
              
              <div className="form-group">
                <label className="form-label">Entry Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Update your entry title..."
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label">Brief Description</label>
                <textarea
                  className="form-textarea"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Update the summary..."
                  required
                  style={{ minHeight: "100px" }}
                />
              </div>
            </div>

            <div className="form-divider"></div>

            <div className="form-section">
              <h3 className="section-title">Detailed Content</h3>
              
              <div className="form-group">
                <label className="form-label">Full Entry</label>
                <textarea
                  className="form-textarea"
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder="Update your detailed thoughts..."
                  required
                  style={{ minHeight: "200px" }}
                />
                <span className="char-count">{detail.length} characters</span>
              </div>
            </div>

            <div className="edit-note">
              <div className="edit-note-title">Important Note</div>
              <p className="edit-note-text">
                Updating this entry will change its last modified date. Your original
                creation date will be preserved in the system.
              </p>
            </div>

            <div className="form-actions">
              <button type="submit" className="update-btn">
                <span>💾</span> Update Entry
              </button>
              <Link to={`/dairy/${dairy.id}`} className="cancel-btn">
                Cancel
              </Link>
            </div>

            <div className="last-updated">
              Original Date: {new Date(dairy.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditDairy;