import React, { useState } from 'react';

const MyComponent = () => {
  const [input1, setInput1] = useState('');
  const [input2, setInput2] = useState('');
  const [displayText, setDisplayText] = useState('');

  const handleClick = () => {
    setDisplayText(`${input1} ${input2}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ marginBottom: '10px' }}>
        <input type="text" value={input1} onChange={(e) => setInput1(e.target.value)}        />
        <input type="text" value={input2} onChange={(e) => setInput2(e.target.value)}/>
      </div>
      <button onClick={handleClick}>
        نمایش متن
      </button>
      {displayText && (
        <p>{displayText}</p>
      )}
    </div>
  );
};

export default MyComponent;
