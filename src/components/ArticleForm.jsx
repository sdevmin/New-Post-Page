import React from "react";

export default function ArticleForm({ value, onChange, touched }) {
  const { title = "", subtitle = "", content = "" } = value;
  const set = (patch) => onChange({ ...value, ...patch });

  const titleError = touched && !title.trim();
  const contentError = touched && !content.trim();

  return (
    <div className="card">
      <div className="field">
        <label className="label">Title *</label>
        <input
          className={`input ${titleError ? "error" : ""}`}
          placeholder="e.g. Understanding React Hooks"
          value={title}
          onChange={(e) => set({ title: e.target.value })}
          aria-invalid={titleError || undefined}
        />
        {titleError && <div className="help-error">Title is required</div>}
      </div>

      <div className="field">
        <label className="label">Subtitle (optional)</label>
        <input
          className="input"
          placeholder="A short summary"
          value={subtitle}
          onChange={(e) => set({ subtitle: e.target.value })}
        />
      </div>

      <div className="field">
        <label className="label">Content *</label>
        <textarea
          className={`textarea ${contentError ? "error" : ""}`}
          placeholder="Write your article here..."
          value={content}
          onChange={(e) => set({ content: e.target.value })}
          aria-invalid={contentError || undefined}
        />
        {contentError && <div className="help-error">Content is required</div>}
      </div>
    </div>
  );
}
