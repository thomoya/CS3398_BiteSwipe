// Updated scan.jsx with normalization and validation
import React, { useState } from "react";
import { db } from "../../../utils/firebase";
import { useAuth } from "../../../context/AuthContext";
import { collection, addDoc } from "firebase/firestore";
import { mealDbIngredients } from "../../../utils/mealDBIngredients";
import "./scan.css";

export default function Scan() {
  const [imageFile, setImageFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [openAIResponse, setOpenAIResponse] = useState("");
  const [validIngredients, setValidIngredients] = useState([]);

  const { currentUser } = useAuth();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setFileName(file.name);
    }
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const filterToValidIngredients = (items, known) => {
    return items.filter((item) => known.includes(item.toLowerCase()));
  };

  const sendToPantry = async () => {
    if (!currentUser || validIngredients.length === 0) return;

    const itemsRef = collection(db, "pantry", currentUser.uid, "items");

    try {
      await Promise.all(
        validIngredients.map((name) =>
          addDoc(itemsRef, {
            name,
            createdAt: new Date(),
          })
        )
      );
      alert("✅ Ingredients sent to your pantry!");
    } catch (err) {
      console.error("❌ Error adding to pantry:", err);
      alert("Failed to send items to pantry.");
    }
  };

  const handleClick = async () => {
    if (!imageFile) {
      console.log("No image selected.");
      return;
    }

    try {
      const base64Image = await convertToBase64(imageFile);

      const response = await fetch(
        "https://api.openai.com/v1/chat/completions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
          },
          body: JSON.stringify({
            model: "gpt-4o",
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text: `Extract only the food ingredients or grocery items from this receipt.\nExclude prices, quantities, and non-food items. Do not include any introductions or explanations.\nOutput a single line of ingredient names, separated by commas only.`,
                  },
                  {
                    type: "image_url",
                    image_url: { url: base64Image },
                  },
                ],
              },
            ],
            max_tokens: 500,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("OpenAI Error:", data);
        setOpenAIResponse("Error getting a response.");
        return;
      }

      const reply = data.choices?.[0]?.message?.content;
      const normalized = reply
        .split(",")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean);

      const valid = filterToValidIngredients(normalized, mealDbIngredients);

      setValidIngredients(valid);
      setOpenAIResponse(valid.join(", "));
    } catch (error) {
      console.error("Error sending image to OpenAI:", error);
      setOpenAIResponse("An unexpected error occurred.");
    }
  };

  return (
    <div className="scan-page">
      <div className="header">
        <h1 className="scan-page-title">Receipt Scan</h1>
      </div>
      <div className="content">
        <div
          className="file-input-container"
          onClick={(e) => {
            if (e.target.tagName !== "INPUT") {
              document.getElementById("file-upload").click();
            }
          }}
        >
          <input
            type="file"
            id="file-upload"
            className="file-input"
            onChange={handleFileChange}
          />
          <label htmlFor="file-upload" className="file-label">
            Upload File
          </label>
          <p className="upload-text">Drag and drop a file or click to upload</p>
        </div>
        {fileName && <p className="file-name">Uploaded: {fileName}</p>}
        <button onClick={handleClick} className="upload-button">
          Process Receipt
        </button>
        {openAIResponse && (
          <div className="response">
            <h2>Extracted Ingredients</h2>
            <p>{openAIResponse}</p>
            <button onClick={sendToPantry} className="send-button">
              Send to Pantry
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
