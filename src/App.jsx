import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title && !details) return; // prevent empty notes

    setTask([{ title, details }, ...task]); // add new note to top
    setTitle("");
    setDetails("");
  };


  const deleteNote = (idx)=>{
    const copyTask = [...task];
copyTask.splice(idx,1);
setTask(copyTask);
  }
  return (
    <div className="min-h-screen bg-yellow-50 flex items-center justify-center px-4 py-6">
      {/* Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-4 gap-6">

        {/* History Sidebar */}
        <div className="bg-white rounded-xl shadow-lg p-4 border-l-8 border-yellow-300 flex flex-col gap-4 overflow-y-auto">
          <h4 className="text-gray-700 font-semibold text-sm text-center w-full mb-2">
            Recent History
          </h4>

          {/* Notes List */}
          <div className="flex flex-col gap-3 w-full">
            {task.map((elem, idx) => (
              <div
                key={idx}
                className="w-full h-20 text-black bg-yellow-100 border border-yellow-300 rounded-lg shadow-sm p-2 relative overflow-hidden"
              >
                <h3 className="leading-tight text-sm font-bold truncate">{elem.title}</h3>
                <p className="mt-1 leading-tight text-xs text-gray-500 truncate">{elem.details}</p>

                {/* Delete button UI */}
                <button
                  className="absolute top-1 right-1 text-red-500 hover:text-red-700 text-xs font-bold px-2 py-0.5 rounded bg-red-100 hover:bg-red-200 transition cursor-pointer"
                onClick={()=>{
                  deleteNote(idx);
                }}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Main Notepad */}
        <div className="md:col-span-3 bg-white rounded-xl shadow-xl p-6 sm:p-8 border-l-8 border-yellow-400">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-700 mb-6 text-center">
            📝 My Notes
          </h1>

          <form className="flex flex-col gap-4" onSubmit={submitHandler}>
            <input
              type="text"
              placeholder="Enter Notes Heading"
              className="px-4 py-3 text-base sm:text-lg border-b-2 border-gray-300 focus:outline-none focus:border-yellow-500 bg-transparent placeholder-gray-400 text-black"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              placeholder="Write details here..."
              rows="6"
              className="px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-yellow-500 resize-none placeholder-gray-400 text-black"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />

            <button
              type="submit"
              className="self-center sm:self-end bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-2 rounded-lg transition-all duration-200 shadow w-full sm:w-auto"
            >
              Save Note
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default App;
