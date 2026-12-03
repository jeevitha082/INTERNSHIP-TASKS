import React, { useState } from 'react';

function FormComponents() {

  const [name, setName] = useState("");

  return (
    <>
      <form>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <h2>Hello {name}</h2>
      </form>
    </>
  );
}

export default FormComponents;