import React, { useState } from "react";
import axios from "axios";

const App = () => {

  const [prompt,setPrompt] = useState("");
  const [colors,setColors] = useState([]);
  const [loading,setLoading] = useState(false);

  const handleGenerate = async() => {

    setLoading(true);
    setColors([]);
    
    try{

      const response = await axios.post("https://openrouter.ai/api/v1/chat/completions",
      {
        model:"deepseek/deepseek-chat-v3.1:free",
        messages:[
          {
          role: "user",
          content:`Give me 5 hex color code ${prompt}`
          } 
        ]
      },
    {
      headers:{
        Authorization:'Bearer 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',
        'Content-Type':'application/json'
      }

    }
  )

  const resultText = response.data.choices[0].message.content;

  const hexMatches = resultText.match(/#[A-Fa-f0-9]{6}/g);

  if(hexMatches){ 
    setColors(hexMatches);
  }

  // setColors(resultText);
  // console.log(hexMatches);
  
  

    }catch(err){
      console.log("Error",err);
      setColors(["#f359a4", "#12eab6", "#097866", "#abcdef"]); //defalut fallback
    }finally{
      setLoading(false);
      setPrompt("");
    }
  }

  // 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
  return (
    <div className="bg-[#1E1B4B] min-h-screen text-white flex flex-col items-center justify-center px-4 py-10">
      <h1 className="text-4xl font-bold mb-4 text-center text-white">
        AI Color Palette
      </h1>

      <input
        type="text"
        className="w-full max-w-md border p-3 rounded bg-[#2A265F] text-white mb-4"
        placeholder="Enter your brand / mood (e.g. sun , moon)"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <button className="bg-[#10B981] text-white px-6 py-2 rounded hover:bg-[#059669]"
      disabled= {loading}
      onClick={handleGenerate}>
        {loading ? "Generating..." : "GeneratePalette"}
      </button>

      {/* Result */}

      {colors.length > 0  && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-10">
          {colors.map((color, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-20 h-20 rounded shadow-lg" style={{backgroundColor: color}}></div>
              <span className="mt-3">{color}</span>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default App;
