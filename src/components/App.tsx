import { useState, useEffect } from 'react';

export default function App() {
  const [text, setText] = useState('');
  
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  };
  
  useEffect(() => {
    console.log(`Make HTTP request with: ${text}`);
  }, [text]);

  return (
    <>
      <input type="text" value={text} onChange={handleChange} />
      <p>Text value: {text}</p>
    </>
  );
}
