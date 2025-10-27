import { useState } from 'react'

import './App.css'

function App() {
  const [text, setText] = useState("");
  const [suggestion, setSuggestion] = useState("");
   const customDictionary = {
    teh: "the",
    wrok: "work",
    fot: "for",
    exampl: "example"
  };

  const handleChange = (e) => {
     const value = e.target.value;
    setText(value);
    if(!value.trim()){
      setSuggestion("");
      return;
    }
    const words = value.match(/[A-Za-z]+/g) || []
    let found = "";
    for(const w of words){
      const lower = w.toLowerCase();
      if(customDictionary[lower]){
        found = customDictionary[lower]
break;
      }
    }
    setSuggestion(found);
  }

  return (
   <div>

    <h1>Spell Check and Auto-Correction</h1>
     <textarea
        placeholder="Enter text..."
        rows={10}
        cols={50}
        value = {text}
        onChange = {handleChange}
      />
       {suggestion && (
        <p>Did you mean: <strong>{suggestion}</strong>?</p>
      )}
   </div>
  )
}

export default App
