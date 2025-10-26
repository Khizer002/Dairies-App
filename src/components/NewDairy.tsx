import React, { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../App/store";
import { addDairy } from "../features/Dairy_slice";
import { useNavigate, Link } from "react-router-dom";
import "./NewDairy.css";

const NewDairy = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [detail, setDetail] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newDairy = {
      id: Date.now(),
      title,
      description,
      detail,
      date: new Date().toISOString().split("T")[0],
    };
    
    dispatch(addDairy(newDairy));
    navigate("/");
  };

  return (
    <div className="new-dairy-page">
      <div className="new-dairy-container">
        <div className="form-header">
          <div className="form-icon">✨</div>
          <h1 className="form-title">Create New Diary Entry</h1>
          <p className="form-subtitle">
            Capture your thoughts and memories for today
          </p>
        </div>

        <div className="form-card">
          <form onSubmit={handleAdd} className="diary-form">
            <div className="form-group">
              <label className="form-label">Entry Title</label>
              <input
                type="text"
                className="form-input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your entry a memorable title..."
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
                placeholder="Write a short summary of your day or thoughts..."
                required
                style={{ minHeight: "100px" }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Detailed Entry</label>
              <textarea
                className="form-textarea"
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="Pour your heart out... Share the full story, feelings, and reflections..."
                required
                style={{ minHeight: "200px" }}
              />
              <span className="char-count">{detail.length} characters</span>
            </div>

            <div className="form-tip">
              <div className="form-tip-title">Journaling Tip</div>
              <p className="form-tip-text">
                Be honest and authentic. Your diary is a safe space to express yourself freely.
                Include details about how you felt, what you learned, or what made today special.
              </p>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-btn">
                <span>💾</span> Save Entry
              </button>
              <Link to="/" className="cancel-btn">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewDairy;