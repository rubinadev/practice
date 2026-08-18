import React, { useState } from "react";
import { X } from "lucide-react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];
    copyTask.push({ title, details });
    setTask(copyTask);
    console.log(copyTask);

    setTitle("");
    setDetails("");
  };
  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white lg:flex">
      {/* LEFT SIDE */}
      <div className="lg:w-1/2 flex flex-col justify-center p-8 lg:p-14">
        <h1 className="text-5xl font-bold mb-8">
          Add <span className="text-blue-500">Notes</span>
        </h1>

        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col gap-5 bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-3xl p-8 shadow-2xl"
        >
          {/* TITLE INPUT */}
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="w-full px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
          />

          {/* DETAILS INPUT */}
          <textarea
            placeholder="Write Details..."
            className="w-full h-52 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 outline-none resize-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition-all"
            value={details}
            onChange={(e) => {
              setDetails(e.target.value);
            }}
          />

          <button
            onClick={() => {
              deleteNote(idx);
            }}
            className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all py-3 rounded-xl font-semibold text-lg shadow-lg"
          >
            Add Note
          </button>
        </form>
      </div>

      {/* RIGHT SIDE */}
      <div className="lg:w-1/2 border-t lg:border-t-0 lg:border-l border-slate-700 bg-slate-950 p-8 lg:p-14">
        <h1 className="text-5xl font-bold mb-8">
          Your <span className="text-yellow-400">Notes</span>
        </h1>

        <div className="flex flex-wrap gap-6 overflow-y-auto h-[75vh] pr-2">
          {task.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="w-35 h-45 bg-yellow-200 text-gray-900 rounded-2xl p-5 shadow-xl hover:scale-105 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold break-words">
                    {elem.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-gray-700 break-words overflow-auto max-h-32">
                    {elem.details}
                  </p>
                </div>

                <button
                  onClick={() => {
                    deleteNote(idx);
                  }}
                  className="mt-5 w-full bg-red-500 hover:bg-red-600 active:scale-95 transition-all text-white py-2 rounded-lg font-semibold"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
