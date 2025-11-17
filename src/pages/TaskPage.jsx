import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

function TaskPage() {
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-slate-500 flex flex-col items-center p-6">

      <button
        onClick={() => navigate(-1)}
        className="mb-6 bg-slate-400 hover:bg-slate-500 transition text-white p-2 rounded-md"
      >
        <ChevronLeftIcon size={20} />
      </button>

      <div className="w-[500px] bg-slate-200 p-6 rounded-md shadow space-y-4">

        <h1 className="text-2xl font-bold text-center text-slate-700">
          Detalhes da tarefa
        </h1>

        <div className="bg-slate-300 p-4 rounded-md shadow-inner">
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <p className="text-slate-700 mt-2">{description}</p>
        </div>

      </div>
    </div>
  );
}

export default TaskPage;
