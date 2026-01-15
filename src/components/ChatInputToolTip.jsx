import { Chatbot } from "supersimpledev";
import './ChatInputTooltip.css';

function ChatInputToolTip({ setInputText }) {
  //get the list of accurate questions the chatbot can answer
  const chatInputQuestions = Object.keys(Chatbot.defaultResponses);

  return (
    <div className="chat-input-tooltip-container">
      <strong>Click to ask any of these questions</strong>
      {chatInputQuestions.map((chatInputQuestion, index) => (
        <p
          className="chat-input-question"
          key={index}
          onClick={() => setInputText(chatInputQuestion)}
        >
          {chatInputQuestion}
        </p>
      ))}
    </div>
  );
}

export default ChatInputToolTip;