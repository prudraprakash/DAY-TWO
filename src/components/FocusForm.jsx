import { useRef, useEffect } from "react";

function FocusForm() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <section className="section">
      <h2>Quick Form</h2>

      <input ref={inputRef} placeholder="Auto focused input" />
    </section>
  );
}

export default FocusForm;