import React, { useState } from "react";
import { FaRobot, FaPaperPlane, FaTimes } from "react-icons/fa";
import axios from "axios";
import "./chatbot.css"; // Make sure you have the CSS file

const API_KEY = "AIzaSyBzlbfpWGcnH7srwu5WMbEeFhMSr0MNU9g"; // Replace with your actual API key

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Welcome to the JVK hospital! How can I assist you today?", sender: "bot", type: "text" },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleSend = async () => {
    if (!userInput.trim()) return;

    const userMessage = { text: userInput, sender: "user", type: "text" };
    setMessages([...messages, userMessage]);
    setUserInput("");
    setIsLoading(true);

    try {
      const botResponse = await getBotResponse(userInput);
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: botResponse.text, sender: "bot", type: botResponse.type },
      ]);
    } catch (error) {
      setMessages((prevMessages) => [
        ...prevMessages,
        { text: "Sorry, I couldn't fetch a response.", sender: "bot", type: "text" },
      ]);
    }
    setIsLoading(false);
  };

  const getBotResponse = async (query) => {
    const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateText?key=${API_KEY}`;

    try {
      const response = await axios.post(API_URL, {
        contents: [{ role: "user", parts: [{ text: query }] }],
      });

      const botMessage = response.data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm not sure about that.";
      const responseType = botMessage.includes("please choose") ? "buttons" : "text";

      return {
        text: botMessage,
        type: responseType,
      };
    } catch (error) {
      console.error("Error fetching response:", error);
      return { text: "I'm having trouble responding right now.", type: "text" };
    }
  };

  const handleButtonClick = (buttonValue) => {
    setUserInput(buttonValue);
    handleSend();
  };

  return (
    <div className="chatbot-container">
      {!isOpen ? (
        <button className="chat-icon" onClick={toggleChat}>
          <FaRobot size={30} />
        </button>
      ) : (
        <div className="chat-window">
          <div className="chat-header">
            <span>Hospital Chatbot</span>
            <FaTimes className="close-icon" onClick={toggleChat} />
          </div>
          <div className="chat-body">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.type === "text" ? (
                  msg.text
                ) : (
                  <div className="button-replies">
                    {msg.text.split(",").map((button, i) => (
                      <button
                        key={i}
                        onClick={() => handleButtonClick(button.trim())}
                      >
                        {button.trim()}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="message bot">
                <span>...</span>
              </div>
            )}
          </div>
          <div className="chat-footer">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button onClick={handleSend}>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;
