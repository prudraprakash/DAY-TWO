import { useState } from "react";

function SecretMessage() {
  const [showSecret, setShowSecret] = useState(false);

  return (
    <section className="section">
      <h2>Secret Message</h2>

      <label>
        <input
          type="checkbox"
          checked={showSecret}
          onChange={() => setShowSecret(!showSecret)}
        />
        Show Secret Message
      </label>

      {showSecret && (
        <p className="secret-text">
          🔐 The secret code is: React123
        </p>
      )}
    </section>
  );
}

export default SecretMessage;