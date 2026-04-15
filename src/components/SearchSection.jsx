import { useState } from "react";

function SearchSection() {
  const [text, setText] = useState("");

  return (
    <section className="section">
      <h2>Search Section</h2>

      <input
        type="text"
        placeholder="Search..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>Preview: {text.toUpperCase()}</p>
    </section>
  );
}

export default SearchSection;