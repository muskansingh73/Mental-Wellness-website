import React from "react";
import ChatbotIcon from "./ChatbotIcon";
import "./Chat.css"
import ChatForm from "./ChatForm";


const ChatApi = () => {
    return (
        <div className="container">
            <div className="chatbot-popup">
                <div className="chat-header">
                    <div className="header-info">
                        <ChatbotIcon />
                        <h2 className="logo-text">ChatBot</h2>
                    </div>
                    <button className="material-symbols-rounded">keyboard_arrow_down</button>
                </div>



                <div className="chat-body">
                    <div className="message bot-message">
                    <ChatbotIcon />
                    <p className="message-text">
                        Hey there <br/> Welcome to your virtual therapist
                    </p>
                    
                    </div>

                    <div className="message user-message">
                    
                    <p className="message-text">
                        Lorem ipsum, dolor sit amet consectetur adipisicing.
                    </p>
                    
                    </div>
                </div>

                <div className="chat-footer">
                    {/* <form action="#" className="chat-form">
                        <input type="text" placeholder="Message..." 
                        className="message-input" required />
                        <button className="material-symbols-rounded">
                        arrow_upward</button>
                    </form> */}
                    <ChatForm />
                </div>
            </div>

        </div>
    )
}

export default ChatApi;