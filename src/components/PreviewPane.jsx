import React from "react";

export default function PreviewPane({ postType, formData }) {
  const isQuestion = postType === "question";
  return (
    <div className="card">
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Live Preview</div>
      <span className={`badge ${isQuestion ? "question" : "article"}`}>
        {isQuestion ? "Question" : "Article"}
      </span>

      <div style={{ marginTop: 12 }}>
        <h2 style={{ margin: "8px 0" }}>{formData.title?.trim() || "Untitled"}</h2>
        {isQuestion ? (
          <>
            <p style={{ whiteSpace: "pre-wrap" }}>{formData.details?.trim() || "No details yet."}</p>
            {formData.tags?.trim() && <p><b>Tags:</b> {formData.tags}</p>}
          </>
        ) : (
          <>
            {formData.subtitle?.trim() && <p><i>{formData.subtitle}</i></p>}
            <p style={{ whiteSpace: "pre-wrap" }}>{formData.content?.trim() || "No content yet."}</p>
          </>
        )}
      </div>
    </div>
  );
}
