
import { useContext } from "react";
import "./Settings.css";
import { Context } from "../../context/Context";

const Settings = () => {
    const { logout, userEmail, theme, toggleTheme } = useContext(Context);

    return (
        <div className="settings-container">
            <h1>Settings</h1>
            <div className="settings-section">
                <h3>Account</h3>
                <p>Email: {userEmail}</p>
                <button onClick={logout}>Sign Out</button>
            </div>
            <div className="settings-section">
                <h3>Preferences</h3>
                <label className="theme-toggle">
                    <input type="checkbox" checked={theme === "dark"} onChange={toggleTheme} />
                    <span>Dark Mode</span>
                </label>
            </div>
        </div>
    )
}

export default Settings;
