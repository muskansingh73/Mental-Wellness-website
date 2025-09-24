// import React, { useState } from 'react';
// import 'tailwindcss/tailwind.css';

// const ChatInterface = () => {
//   const [messages, setMessages] = useState([
//     { sender: 'Yuri', text: "Hello! I'm Yuri, your virtual mental health therapist. 😊 How can I assist you today?" }
//   ]);
//   const [input, setInput] = useState('');

//   const handleSend = () => {
//     if (input.trim()) {
//       setMessages([...messages, { sender: 'User', text: input }]);
//       setInput('');

//       // Here you would integrate with Google Generative AI to get a response
//       // For now, we'll just simulate a response
//       setTimeout(() => {
//         setMessages(prevMessages => [
//           ...prevMessages,
//           { sender: 'Yuri', text: 'How can I help you today?' }
//         ]);
//       }, 1000);
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gray-100">
//       <div className="flex flex-col flex-grow p-4 overflow-auto">
//         {messages.map((message, index) => (
//           <div key={index} className={`flex ${message.sender === 'Yuri' ? 'justify-start' : 'justify-end'}`}>
//             <div className={`p-2 m-2 rounded-lg ${message.sender === 'Yuri' ? 'bg-green-200' : 'bg-blue-200'}`}>
//               {message.text}
//             </div>
//           </div>
//         ))}
//       </div>
//       <div className="flex p-4 bg-white">
//         <input
//           type="text"
//           className="flex-grow p-2 border border-gray-300 rounded-lg"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type your message here..."
//         />
//         <button
//           className="p-2 ml-2 text-white bg-blue-500 rounded-lg"
//           onClick={handleSend}
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ChatInterface;

