import React, { useState } from 'react';
import { Skull, CheckSquare, PlusCircle, Trash2 } from 'lucide-react';

type Task = {
  id: number;
  text: string;
  challenge: string;
  chaosOption: string;
  normalOption: string;
};

const philosophicalResponses = [
  "存在の意味を問い直すべきではないか？",
  "この行動は真に汝の意志なのか？",
  "社会の枷から解放される時が来たのではないか？",
  "この努力は虚無への逃避ではないのか？",
  "常識という牢獄に囚われてはいないか？"
];

const chaosOptions = [
  "全てを投げ捨て富士山に登る",
  "スマートフォンを川に投げ込む",
  "全財産を美術品に変える",
  "砂漠で瞑想する",
  "全ての予定をキャンセルして森を歩く"
];

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');

  const generatePhilosophicalResponse = () => {
    const response = philosophicalResponses[Math.floor(Math.random() * philosophicalResponses.length)];
    const chaos = chaosOptions[Math.floor(Math.random() * chaosOptions.length)];
    return { response, chaos };
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    const { response, chaos } = generatePhilosophicalResponse();
    const normalOption = `粛々と${newTask}を実行する`;

    const task: Task = {
      id: Date.now(),
      text: newTask,
      challenge: response,
      chaosOption: chaos,
      normalOption: normalOption,
    };

    setTasks([...tasks, task]);
    setNewTask('');
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
          実存的タスク管理
        </h1>
        
        <form onSubmit={addTask} className="mb-8">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="新しいタスクを入力..."
              className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2"
            >
              <PlusCircle size={20} />
              追加
            </button>
          </div>
        </form>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-gray-800 rounded-lg p-6 space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold">{task.text}</h3>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              
              <p className="text-gray-400 italic">『{task.challenge}』</p>
              
              <div className="space-y-2">
                <button className="w-full p-3 bg-red-900/30 text-red-400 rounded-lg hover:bg-red-900/50 transition-colors flex items-center gap-2">
                  <Skull size={20} />
                  {task.chaosOption}
                </button>
                
                <button className="w-full p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors flex items-center gap-2">
                  <CheckSquare size={20} />
                  {task.normalOption}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;