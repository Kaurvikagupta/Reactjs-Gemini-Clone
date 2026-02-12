
import { useContext } from "react";
import "./Activity.css";
import { Context } from "../../context/Context";
import { MdMessage, MdHistory } from "react-icons/md";

const Activity = () => {
    const { prevPrompts, onSent, setRecentPrompt } = useContext(Context);

    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt);
        await onSent(prompt);
    }

    return (
        <div className="activity-container">
            <div className="activity-header">
                <MdHistory size={32} color="#4b90ff" />
                <h1>Your Activity</h1>
            </div>
            <p className="activity-sub">Track your recent conversations and prompts.</p>

            <div className="activity-list">
                {prevPrompts.length === 0 ? (
                    <div className="empty-activity">
                        <p>No recent activity found. Start a new chat to see it here!</p>
                    </div>
                ) : (
                    prevPrompts.map((item, index) => (
                        <div key={index} className="activity-item" onClick={() => loadPrompt(item)}>
                            <MdMessage size={20} color="#585858" />
                            <div className="activity-details">
                                <p className="activity-text">{item}</p>
                                <p className="activity-date">{new Date().toLocaleDateString()}</p>
                            </div>
                        </div>
                    )).reverse()
                )}
            </div>
        </div>
    )
}

export default Activity;
