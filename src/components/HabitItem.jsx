import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState(habit);

  const today = new Date().toISOString().split("T")[0];
  const isDoneToday = habit.completedDates?.includes(today);

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
        <p className="text-xs text-slate-400 font-semibold">EDIT HABIT</p>

        <input
          value={editData.name}
          onChange={(e) =>
            setEditData({ ...editData, name: e.target.value })
          }
          className="w-full border p-2 rounded"
        />

        <div className="flex gap-2">
          <select
            value={editData.priority}
            onChange={(e) =>
              setEditData({ ...editData, priority: e.target.value })
            }
            className="border p-2 rounded w-1/2"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <select
            value={editData.category}
            onChange={(e) =>
              setEditData({ ...editData, category: e.target.value })
            }
            className="border p-2 rounded w-1/2"
          >
            <option>Health</option>
            <option>Growth</option>
            <option>Mindset</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="bg-indigo-600 text-white px-4 py-2 rounded w-full"
          >
            Save Changes
          </button>

          <button
            onClick={() => setEditing(false)}
            className="border px-4 py-2 rounded"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-2">
          <span className="text-xs font-semibold text-indigo-600">
            {habit.category?.toUpperCase()}
          </span>
          <span className="text-xs font-semibold bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded">
            {habit.priority?.toUpperCase()}
          </span>
        </div>

        <div className="text-right">
          <p className="text-sm font-semibold">
            {getStreak(habit.completedDates || [])}
          </p>
          <p className="text-xs text-slate-400">STREAK</p>
        </div>
      </div>

      <div className="mb-2">
        <p className="text-xs text-slate-400">FOCUS</p>
        <p className="text-sm font-semibold">{habit.category}</p>
      </div>

      <h3 className={`text-lg font-semibold mb-1 ${isDoneToday ? "line-through text-slate-400" : "text-slate-800"}`}>
        {habit.name}
      </h3>

      <p className="text-sm text-slate-400 mb-3 border-l-2 pl-2">
        {habit.motivation}
      </p>

      <div className="flex justify-between items-center mt-4">
        <div>
          <p className="text-xs text-slate-400">GOAL</p>
          <p className="text-sm font-semibold">
            {habit.goal} {habit.unit?.toLowerCase()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setEditing(true)}
            className="text-sm text-slate-600"
          >
            Edit
          </button>

          <button
            onClick={() => deleteHabit(habit.id)}
            className="text-sm text-slate-600"
          >
            Delete
          </button>

          <button
            onClick={() => toggleHabit(habit.id)}
            className={`px-4 py-2 rounded-md text-sm ${
              isDoneToday
                ? "bg-green-500 text-white"
                : "bg-indigo-600 text-white"
            }`}
          >
            {isDoneToday ? "Completed" : "Complete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default HabitItem;