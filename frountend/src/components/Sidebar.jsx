import React from "react";
import { FaArrowCircleLeft } from "react-icons/fa";
import { ChatData } from "../context/ChatContext";
import { MdDelete } from "react-icons/md";
import { LoadingSpinner } from "./Loading";
import { UserData } from "../context/USerContext";
const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { chats, createChat, createLod, deleteChat, setSelected } = ChatData();
  const { logoutHandler } = UserData();
  const deleteChatHandler = (id) => {
    if (confirm("Are you sure you wnat to detete this chat")) {
      deleteChat(id);
    }
  };
  const clickEvent = (id) => {
    setSelected(id);
    toggleSidebar();
  };

  return (
    <div
      className={`fixed inset-0 bg-gray-800 p-4 transition-transform transform md:relative md:translate-x-0 md:w-1/4 md:block ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <button
        className="md:hidden p-2 mb-4 bg-gray-700 rounded text-4xl"
        onClick={toggleSidebar}
      >
        <FaArrowCircleLeft />
      </button>

      <div className="text-2xl font-semibold mb-6 select-none">Boom-Box</div>
      <div className="mb-4">
        <button
          onClick={createChat}
          className="w-full py-2 bg-gray-700 hover:bg-gray-600 rounded"
        >
          {createLod ? <LoadingSpinner /> : " New Chat +"}
        </button>
      </div>
      <div>
        <p className="text-sm text-gray-400 mb-2 select-none ">Recent</p>
        <div className="max-h-[550px] overflow-y-auto mb-20 md:mb-0 thin-scrollbar ">
          {chats && chats.length > 0 ? (
            chats.map((e) => (
              <button
                onClick={() => clickEvent(e._id)}
                key={e._id}
                className="w-full text-left py-2 px-2 bg-gray-700  hover:bg-gray-600 rounded mt-2 flex justify-between items-center"
              >
                <span>{e.latestMessage.slice(0, 38)}...</span>
                <button
                  className="bg-red-600 text-white text-xl px-3 py-2 rounded-md hover:bg-700"
                  onClick={() => deleteChatHandler(e._id)}
                >
                  <MdDelete />
                </button>
              </button>
            ))
          ) : (
            <p>No Chats Yet</p>
          )}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 p-4 w-full ">
        <button
          className="bg-red-600 text-white text-xl px-3 py-2 rounded-md hover:bg-700"
          onClick={logoutHandler}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
