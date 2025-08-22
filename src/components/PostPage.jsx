import React, { useMemo, useState } from "react";
import PostTypeToggle from "./PostTypeToggle";
import QuestionForm from "./QuestionForm";
import ArticleForm from "./ArticleForm";
import PreviewPane from "./PreviewPane";

export default function PostPage() {
  const [postType, setPostType] = useState("question");
  const [questionData, setQuestionData] = useState({ title: "", details: "", tags: "" });
  const [articleData, setArticleData] = useState({ title: "", subtitle: "", content: "" });
  const [touched, setTouched] = useState(false);
  const [posted, setPosted] = useState(false);

  const { isValid, activePayload } = useMemo(() => {
    if (postType === "question") {
      const ok = questionData.title.trim() && questionData.details.trim();
      return { isValid: !!ok, activePayload: { type: "question", ...questionData } };
    }
    const ok = articleData.title.trim() && articleData.content.trim();
    return { isValid: !!ok, activePayload: { type: "article", ...articleData } };
  }, [postType, questionData, articleData]);

  function handlePost() {
    setTouched(true);
    if (!isValid) return;
    console.log("Submitted payload:", activePayload);
    setPosted(true);
    if (postType === "question") setQuestionData({ title: "", details: "", tags: "" });
    else setArticleData({ title: "", subtitle: "", content: "" });
    setTimeout(() => setPosted(false), 2000);
  }

  return (
    <div className="page">
      <div className="header">
        <h1>New Post</h1>
        <p>Choose a post type and fill the required fields, then click Post.</p>
      </div>

      <div className="grid">
        {/* Left: Form card */}
        <div>
          <div className="card" style={{ marginBottom: 12 }}>
            <PostTypeToggle postType={postType} setPostType={(t) => { setPostType(t); setTouched(false); }} />
          </div>

          {postType === "question" ? (
            <QuestionForm value={questionData} onChange={setQuestionData} touched={touched} />
          ) : (
            <ArticleForm value={articleData} onChange={setArticleData} touched={touched} />
          )}

          {!isValid && touched && (
            <div style={{ color: "var(--danger)", marginTop: 10 }}>
              Please fill the required fields before posting.
            </div>
          )}

          <button className="btn" onClick={handlePost} disabled={!isValid} style={{ marginTop: 12 }}>
            Post
          </button>
        </div>

        {/* Right: Preview card */}
        <PreviewPane
          postType={postType}
          formData={postType === "question" ? questionData : articleData}
        />
      </div>

      {posted && <div className="toast">Post submitted (simulated). Check console.</div>}
    </div>
  );
}
