import React, { useEffect, useRef, useState } from "react";
import Sidebar from "../components/Sidebar";
import { FaArrowCircleRight } from "react-icons/fa";
import Header from "../components/Header";
import { ChatData } from "../context/ChatContext.jsx";
import { TbRobot } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";
import { MdSend } from "react-icons/md";
import { LoadingBig, LoadingSmall } from "../components/Loading";
const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };
  const {
    fetchResponse,
    message,
    prompt,
    setPrompt,
    newRequestLoading,
    loading,
    chats,
  } = ChatData();
  const submitHandler = (e) => {
    e.preventDefault();
    fetchResponse();
  };
  const messagecontainerRef = useRef();
  useEffect(() => {
    if (messagecontainerRef.current) {
      messagecontainerRef.current.scrollTo({
        top: messagecontainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [message]);
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar isOpen={isOpen} toggleSidebar={toggleSidebar} />

      <div className="flex flex-1 flex-col">
        <button
          className="md:hidden p-4 bg-gray-800 text-4xl"
          onClick={toggleSidebar}
        >
          <FaArrowCircleRight />
        </button>

        <Header />

        {loading ? (
          <div className="flex-1 p-5 overflow-y-auto">
            <LoadingBig />
          </div>
        ) : (
          <>
            <div
              className="flex-1 overflow-y-auto p-5 pb-28 thin-scrollbar"
              ref={messagecontainerRef}
            >
              {message && message.length > 0 ? (
                message.map((e, i) => (
                  <div key={i}>
                    <div className="mb-4 p-4 rounded bg-blue-700 text-white flex gap-1">
                      <div className="bg-white p-2 rounded-full text-black text-2xl h-10">
                        <CgProfile />
                      </div>
                      {e.question}
                    </div>
                    <div className="mb-4 p-4 rounded bg-gray-700 text-white flex gap-1">
                      <div className="bg-white p-2 rounded-full text-black text-2xl h-10">
                        <TbRobot />
                      </div>
                      <p dangerouslySetInnerHTML={{ __html: e.answer }}></p>
                    </div>
                  </div>
                ))
              ) : (
                <p>No Chat Yet</p>
              )}
              {newRequestLoading && <LoadingSmall />}
            </div>

            {chats && chats.length === 0 ? (
              ""
            ) : (
              <>
                {" "}
                {!isOpen && (
                  <div className="fixed bottom-0 right-0 left-auto p-4 bg-gray-900 w-full md:w-[75%]">
                    <form
                      onSubmit={submitHandler}
                      className="flex justify-center items-center h-15 gap-x-1 "
                    >
                      <input
                        type="text"
                        placeholder="Enter a promp here"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        required
                        className="bg-gray-700 text-white  flex-grow px-4 h-full rounded-l outline-none "
                      />
                      <button className="bg-gray-700 text-white h-full px-4 rounded-r flex items-center justify-center text-2xl">
                        <MdSend />
                      </button>
                    </form>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
