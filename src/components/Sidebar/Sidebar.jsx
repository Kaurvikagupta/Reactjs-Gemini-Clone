

import { useContext, useState } from "react";
import "./Sidebar.css";
import { IoMenu } from "react-icons/io5";
import { FaPlus } from "react-icons/fa6";
import { MdMessage, MdHistory, MdHelpOutline, MdSettings } from "react-icons/md";
import { Context } from "../../context/Context";


const Sidebar = () => {
    const [extended, setExtended] = useState(false);
    const { onSent, prevPrompts, setRecentPrompt, newChat, setView } = useContext(Context);

    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt);
        setView("chat");
        await onSent(prompt);
    }

    return (
        <div className="sidebar">
            <div className="top">
                <IoMenu onClick={() => setExtended(prev => !prev)} className="menu" size={20} />
                <div onClick={() => { newChat(); setView("chat"); }} className="new-chat">
                    <FaPlus size={20} />
                    {extended ? <p>New Chat</p> : null}
                </div>
                {extended ? (
                    <div className="recent">
                        <p className="recent-title">Recent</p>
                        {prevPrompts.map((item, index) => {
                            return (
                                <div key={index} onClick={() => loadPrompt(item)} className="recent-entry">
                                    <MdMessage size={20} />
                                    <p>{item.slice(0, 18)} ...</p>
                                </div>
                            )
                        })}
                    </div>
                ) : null}
            </div>
            <div className="bottom">
                <div onClick={() => setView("help")} className="bottom-item recent-entry">
                    <MdHelpOutline size={20} />
                    {extended ? <p>Help</p> : null}
                </div>
                <div onClick={() => setView("activity")} className="bottom-item recent-entry">
                    <MdHistory size={20} />
                    {extended ? <p>Activity</p> : null}
                </div>
                <div onClick={() => setView("settings")} className="bottom-item recent-entry">
                    <MdSettings size={20} />
                    {extended ? <p>Settings</p> : null}
                </div>
            </div>
        </div>
    )
}

export default Sidebar

