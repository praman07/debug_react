import { useForm } from "react-hook-form";
import { useHabit } from "../context/HabitContext";

const HabitForm = () => {
  const { addHabit } = useHabit();

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      unit: "Minutes",
      category: "Mindset",
      priority: "Medium",
    },
  });

  const onSubmit = (values) => {
    const payload = {
      ...values,
      id: crypto.randomUUID(),
      completedDates: [],
    };

    addHabit(payload);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("name", { required: true })}
        placeholder="e.g. Morning Exercise"
        className="w-full border border-slate-200 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="flex gap-3">
        <input
          {...register("goal", { required: true })}
          placeholder="30"
          className="border border-slate-200 p-3 rounded-md w-1/2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          {...register("unit")}
          className="border border-slate-200 p-3 rounded-md w-1/2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Minutes">Minutes</option>
          <option value="Pages">Pages</option>
          <option value="Reps">Reps</option>
          <option value="Liters">Liters</option>
        </select>
      </div>

      <div className="flex gap-3">
        <input
          type="date"
          {...register("startDate")}
          className="border border-slate-200 p-3 rounded-md w-1/2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <select
          {...register("category")}
          className="border border-slate-200 p-3 rounded-md w-1/2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Mindset">Mindset</option>
          <option value="Health">Health</option>
        </select>
      </div>

      <textarea
        {...register("motivation")}
        placeholder="Why is this important to you?"
        className="w-full border border-slate-200 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="flex items-center gap-6">
        <label className="flex items-center gap-2">
          <input type="radio" value="Low" {...register("priority")} />
          Low
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" value="Medium" {...register("priority")} />
          Medium
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" value="High" {...register("priority")} />
          High
        </label>
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-md font-medium"
      >
        Create Habit
      </button>
    </form>
  );
};

export default HabitForm;