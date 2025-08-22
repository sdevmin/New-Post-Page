import React from "react";

export default function QuestionForm({ value, onChange, touched }) {
  const { title = "", details = "", tags = "" } = value;
  const set = (patch) => onChange({ ...value, ...patch });

  const titleError = touched && !title.trim();
  const detailsError = touched && !details.trim();

  return (
    <div className="card">
      <div className="field">
        <label className="label">Title *</label>
        <input
          className={`input ${titleError ? "error" : ""}`}
          placeholder="e.g. How do I fix state updates in React?"
          value={title}
          onChange={(e) => set({ title: e.target.value })}
          aria-invalid={titleError || undefined}
        />
        {titleError && <div className="help-error">Title is required</div>}
      </div>

      <div className="field">
        <label className="label">Details *</label>
        <textarea
          className={`textarea ${detailsError ? "error" : ""}`}
          placeholder="Describe your question clearly..."
          value={details}
          onChange={(e) => set({ details: e.target.value })}
          aria-invalid={detailsError || undefined}
        />
        {detailsError && <div className="help-error">Details are required</div>}
      </div>

      <div className="field">
        <label className="label">Tags (comma separated)</label>
        <input
          className="input"
          placeholder="react, hooks, state"
          value={tags}
          onChange={(e) => set({ tags: e.target.value })}
        />
      </div>
    </div>
  );
}
