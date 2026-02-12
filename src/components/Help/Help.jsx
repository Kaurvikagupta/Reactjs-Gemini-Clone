
import "./Help.css";

const Help = () => {
    return (
        <div className="help-container">
            <h1>Help & Support</h1>
            <div className="help-item">
                <h3>Getting Started</h3>
                <p>Learn how to use Gemini Clone to assist with writing, learning, planning, and more.</p>
            </div>
            <div className="help-item">
                <h3>Image Uploads</h3>
                <p>You can drag and drop images or use the upload button to analyze images with your prompts.</p>
            </div>
            <div className="help-item">
                <h3>Voice Commands</h3>
                <p>Click the microphone icon to use speech-to-text functionality for hands-free prompting.</p>
            </div>
        </div>
    )
}

export default Help;
