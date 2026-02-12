
import { createContext, useState, useEffect } from "react";
import runChat from "../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);

    const [resultData, setResultData] = useState("");
    const [image, setImage] = useState(null);
    const [user, setUser] = useState(localStorage.getItem("user") === "true");
    const [userEmail, setUserEmail] = useState(localStorage.getItem("userEmail") || "");
    const [view, setView] = useState("chat"); // chat, settings, help, activity
    const [isListening, setIsListening] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

    useEffect(() => {
        document.body.className = theme;
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === "light" ? "dark" : "light");
    }

    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = Recognition ? new Recognition() : null;

    if (recognition) {
        recognition.continuous = false;
        recognition.lang = 'en-US';
        recognition.interimResults = false;
    }

    const startListening = () => {
        if (recognition) {
            setIsListening(true);
            recognition.start();
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsListening(false);
            };
            recognition.onerror = (event) => {
                console.error("Speech recognition error", event.error);
                setIsListening(false);
            }
            recognition.onend = () => setIsListening(false);
        }
    }


    const login = (email, password) => {
        setUser(true);
        setUserEmail(email);
        setView("chat");
        localStorage.setItem("user", "true");
        localStorage.setItem("userEmail", email);
    }
    const logout = () => {
        setUser(false);
        setUserEmail("");
        setView("chat");
        localStorage.removeItem("user");
        localStorage.removeItem("userEmail");
    }

    const delayPara = (index, nextWord) => {
        setTimeout(function () {
            setResultData(prev => prev + nextWord);
        }, 75 * index)
    }


    const newChat = () => {
        setLoading(false);
        setShowResult(false);
        setImage(null);
        setInput("");
    }


    const onSent = async (prompt) => {
        setResultData("");
        setLoading(true);
        setShowResult(true);
        let response;
        if (prompt !== undefined) {
            // If a prompt is passed directly (e.g. from history), use it.
            // Note: Current history implementation doesn't store the image, so this will be text-only re-run.
            response = await runChat(prompt);
            setRecentPrompt(prompt)
        }
        else {
            setPrevPrompts(prev => [...prev, input])
            setRecentPrompt(input)
            response = await runChat(input, image ? {
                inlineData: {
                    data: image,
                    mimeType: "image/jpeg"
                }
            } : null)
        }
        let responseArray = response.split("**");
        let newResponse = "";
        for (let i = 0; i < responseArray.length; i++) {
            if (i === 0 || i % 2 !== 1) {
                newResponse += responseArray[i];
            }
            else {
                newResponse += "<b>" + responseArray[i] + "</b>";
            }
        }
        let newResponse2 = newResponse.split("*").join("</br>");
        let newResponseArray = newResponse2.split(" ");
        for (let i = 0; i < newResponseArray.length; i++) {
            const nextWord = newResponseArray[i];
            delayPara(i, nextWord + " ");
        }
        setLoading(false);
        setInput("");

    }

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        onSent,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,


        input,
        setInput,
        newChat,
        image,
        setImage,
        user,
        userEmail,
        login,
        logout,
        startListening,
        isListening,
        view,
        setView,
        theme,
        toggleTheme
    }

    return (
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )

}

export default ContextProvider
