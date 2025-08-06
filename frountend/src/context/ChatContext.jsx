import axios from "axios";
import { useContext, useEffect, useState, createContext } from "react";
import { server } from "../main";
import toast from "react-hot-toast";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [message, setMessage] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [newRequestLoading, setNewRequestLoading] = useState(false);
  const [chats, setChats] = useState([]);
  const [selected, setSelected] = useState(null);
  const [createLod, setCreateLod] = useState(false);
  const [loading, setLoading] = useState(false);

  async function fetchResponse() {
    if (!prompt.trim()) return alert("Write prompt");
    setNewRequestLoading(true);

    try {
      const response = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAox8zgGx7OY9PAUHbOaj4YH3TXL0mnEiQ",
        {
          contents: [{ parts: [{ text: prompt }] }],
        }
      );

      const answer = response.data.candidates[0].content.parts[0].text;
      const newMessage = {
        question: prompt,
        answer,
      };

      setMessage((prev) => [...prev, newMessage]);
      setPrompt("");

      if (selected) {
        await axios.post(`${server}/api/chat/${selected}`, newMessage, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });
      }
    } catch (error) {
      alert("Something went wrong");
      console.error(error);
    } finally {
      setNewRequestLoading(false);
    }
  }

  async function fetchChat() {
    try {
      const { data } = await axios.get(`${server}/api/chat/all`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setChats(data);
      if (data.length > 0) setSelected(data[0]._id);
    } catch (error) {
      console.error(error);
    }
  }

  async function createChat() {
    setCreateLod(true);
    try {
      await axios.post(
        `${server}/api/chat/new`,
        {},
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      fetchChat();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setCreateLod(false);
    }
  }

  async function fetchMessage() {
    if (!selected) return;
    setLoading(true);
    try {
      const { data } = await axios.get(`${server}/api/chat/${selected}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setMessage(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function deleteChat(id) {
    try {
      const { data } = await axios.delete(`${server}/api/chat/${id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      toast.success(data.message);
      fetchChat();
      window.location.reload();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  }

  useEffect(() => {
    fetchChat();
  }, []);

  useEffect(() => {
    if (selected) fetchMessage();
  }, [selected]);

  return (
    <ChatContext.Provider
      value={{
        fetchResponse,
        message,
        prompt,
        setPrompt,
        newRequestLoading,
        chats,
        createChat,
        createLod,
        selected,
        setSelected,
        loading,
        setLoading,
        deleteChat,
        fetchChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatData = () => useContext(ChatContext);
