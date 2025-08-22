import React from "react";

export default function PostTypeToggle({ postType, setPostType }) {
  return (
    <div className="radio-group">
      <label className="radio">
        <input
          type="radio"
          name="postType"
          value="question"
          checked={postType === "question"}
          onChange={() => setPostType("question")}
        />
        Question
      </label>
      <label className="radio">
        <input
          type="radio"
          name="postType"
          value="article"
          checked={postType === "article"}
          onChange={() => setPostType("article")}
        />
        Article
      </label>
    </div>
  );
}
