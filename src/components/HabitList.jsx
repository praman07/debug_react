import { useHabit } from "../context/HabitContext";
import HabitItem from "./HabitItem";

const HabitList = () => {
  const { habits = [], showAll } = useHabit();

  const today = new Date().toISOString().split("T")[0];

  const completedToday = habits.filter((h) =>
    h.completedDates?.includes(today)
  ).length;

  const progressPercent =
    habits.length > 0
      ? Math.round((completedToday / habits.length) * 100)
      : 0;

  const topCategory = habits.reduce((acc, h) => {
    acc[h.category] = (acc[h.category] || 0) + 1;
    return acc;
  }, {});

  const mainFocus =
    Object.keys(topCategory).length > 0
      ? Object.keys(topCategory).reduce((a, b) =>
          topCategory[a] < topCategory[b] ? b : a
        )
      : null;

  const visibleHabits = showAll ? habits : habits.slice(0, 3);

  return (
    <div className="max-w-2xl mx-auto mt-6 px-4 pb-20 space-y-6 flex  justify-center">

      {habits.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          
          <div className="flex justify-between items-center mb-2">
            <div>
              <p className="text-xs text-slate-400 font-semibold">
                DAILY PROGRESS
              </p>
              <h2 className="text-lg font-semibold text-slate-800">
                {completedToday === habits.length
                  ? "All caught up!"
                  : "Keep going"}
              </h2>
            </div>

            <p className="text-sm text-slate-600">
              {completedToday} / {habits.length}
            </p>
          </div>

          <div className="w-full h-2 bg-slate-200 rounded-full mb-4">
            <div
              className="h-2 bg-indigo-600 rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex justify-between text-sm mt-2">
            <div>
              <p className="text-xs text-slate-400">FOCUS</p>
              <p className="font-semibold text-slate-800">
                {mainFocus || "—"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-400">PRIORITY</p>
              <p className="font-semibold text-slate-800">
                {habits.filter((h) => h.priority === "High").length} High Tasks
              </p>
            </div>
          </div>
        </div>
      )}

      {habits.length === 0 ? (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center w-[70%] py-10">
          <h3 className="text-lg font-semibold text-slate-700">
            No habits yet
          </h3>
          <p className="text-sm text-slate-400">
            Start your journey by adding a new habit above.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleHabits.map((habit) => (
            <HabitItem key={habit.id} habit={habit} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HabitList;