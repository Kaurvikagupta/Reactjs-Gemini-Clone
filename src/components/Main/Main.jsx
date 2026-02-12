

import { useContext, useRef, useState } from "react";
import "./Main.css";
import { FaUserCircle, FaCompass, FaLightbulb, FaCode } from "react-icons/fa";
import { MdAddPhotoAlternate, MdMic, MdLogout, MdLogin, MdDelete, MdSettings, MdHistory } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import { Context } from "../../context/Context";
import Login from "../Login/Login";
import Settings from "../Settings/Settings";
import Help from "../Help/Help";
import Activity from "../Activity/Activity";

const Main = () => {
    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input, image, setImage, user, logout, startListening, isListening, view, setView, userEmail } = useContext(Context);
    const fileInputRef = useRef(null);
    const [showProfile, setShowProfile] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result.split(',')[1]);
            };
            reader.readAsDataURL(file);
        }
    };

    if (!user) {
        return <Login />;
    }

    const renderView = () => {
        switch (view) {
            case "settings":
                return <Settings />;
            case "help":
                return <Help />;
            case "activity":
                return <Activity />;
            default:
                return (
                    <div className="main-container">
                        {!showResult
                            ? <>
                                <div className="greet">
                                    <p><span>Hello, {userEmail.split('@')[0]}.</span></p>
                                    <p>How can I help you today?</p>
                                </div>
                                <div className="cards">
                                    <div className="card">
                                        <p>Suggest beautiful places to see on an upcoming road trip</p>
                                        <FaCompass className="icon" size={35} color="#585858" />
                                    </div>
                                    <div className="card">
                                        <p>Briefly summarize this concept: urban planning</p>
                                        <FaLightbulb className="icon" size={35} color="#585858" />
                                    </div>
                                    <div className="card">
                                        <p>Brainstorm team bonding activities for our work retreat</p>
                                        <MdAddPhotoAlternate className="icon" size={35} color="#585858" />
                                    </div>
                                    <div className="card">
                                        <p>Improve the readability of the following code</p>
                                        <FaCode className="icon" size={35} color="#585858" />
                                    </div>
                                </div>
                            </>
                            : <div className="result">
                                <div className="result-title">
                                    <FaUserCircle size={40} className="user-icon" />
                                    <p>{recentPrompt}</p>
                                </div>
                                <div className="result-data">
                                    <img src="https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d4735304ff6292a690345.svg" alt="" />
                                    {loading
                                        ? <div className="loader">
                                            <hr />
                                            <hr />
                                            <hr />
                                        </div>
                                        : <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                                    }
                                </div>
                            </div>
                        }

                        <div className="main-bottom">
                            <div className="search-box">
                                <input onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && input) onSent() }} value={input} type="text" placeholder="Enter a prompt here" />
                                <div className="input-icons">
                                    <input type="file" hidden ref={fileInputRef} onChange={handleFileChange} accept="image/*" />
                                    <MdAddPhotoAlternate size={20} onClick={() => fileInputRef.current.click()} style={{ cursor: 'pointer' }} />
                                    <MdMic size={20} onClick={startListening} style={{ color: isListening ? "red" : "inherit", cursor: 'pointer' }} />
                                    {input || image ? <IoSend onClick={() => onSent()} size={20} cursor="pointer" /> : null}
                                </div>
                                {image && (
                                    <div className="image-preview">
                                        <img src={`data:image/jpeg;base64,${image}`} alt="Preview" />
                                        <MdDelete className="delete-icon" onClick={() => setImage(null)} />
                                    </div>
                                )}
                            </div>
                            <p className="bottom-info">
                                Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps
                            </p>
                        </div>
                    </div>
                );
        }
    }

    return (
        <div className="main">
            <div className="nav">
                <p onClick={() => setView("chat")} style={{ cursor: "pointer" }}>Gemini</p>
                <div style={{ position: "relative" }}>
                    <FaUserCircle
                        size={40}
                        className="user-icon"
                        onClick={() => setShowProfile(!showProfile)}
                        style={{ cursor: "pointer", color: user ? "#4b90ff" : "#585858" }}
                    />
                    {showProfile && (
                        <div className="profile-dropdown">
                            <p>{userEmail}</p>
                            <div className="profile-item" onClick={() => { setView("activity"); setShowProfile(false); }}>
                                <MdHistory />
                                <p>Activity</p>
                            </div>
                            <div className="profile-item" onClick={() => { setView("settings"); setShowProfile(false); }}>
                                <MdSettings />
                                <p>Settings</p>
                            </div>
                            <div className="profile-item" onClick={() => { logout(); setShowProfile(false); }}>
                                <MdLogout />
                                <p>Logout</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {renderView()}
        </div>
    )
}


export default Main
