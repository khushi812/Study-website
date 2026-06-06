import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";
import {
  addTask,
  updateTask as updateTaskData,
  deleteTask,
} from "../lib/firestoreTasks";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Textarea } from "../components/ui/textarea";
import { Layout } from "../components/Layout";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../components/ui/alert-dialog";

import { ArrowLeft, Trash2 } from "lucide-react";

const today = new Date().toISOString().split("T")[0];

interface TaskData {
  title: string;
  description: string;
  dueDate: string;
  dueTime: string; // 🔥 NEW
  category: string;
  priority: string;
}

export default function TaskForm() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const [formData, setFormData] = useState<TaskData>({
    title: "",
    description: "",
    dueDate: new Date().toISOString().split("T")[0],
    dueTime: "12:00", // 🔥 NEW
    category: "Programming",
    priority: "medium",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log("🔥 Submit clicked");

    if (!user?.uid) {
      console.error("❌ No user ID – cannot add/update task");
      return;
    }

    setLoading(true);

    try {
      // 🔥 DATE + TIME COMBINED
      const dueDate = new Date(
        `${formData.dueDate}T${formData.dueTime}`
      );

      if (id) {
        // ✅ UPDATE TASK
        await updateTaskData(id, {
          title: formData.title,
          description: formData.description,
          dueDate,
          category: formData.category,
          priority: formData.priority,
        });

        console.log("✅ Task updated");
      } else {
        // ✅ CREATE TASK
        const taskData = {
          title: formData.title,
          description: formData.description,
          dueDate,
          dueTime: formData.dueTime, // 🔥 NEW
          category: formData.category,
          priority: formData.priority,
          status: "pending",
          userId: user.uid,
        };

        console.log("🔥 Sending task data:", taskData);

        const success = await addTask(taskData);

        if (success) {
          console.log("✅ Task saved");
          navigate("/dashboard");
        }
      }

      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Error saving task:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!id) return;

    try {
      await deleteTask(id);

      console.log("✅ Task deleted");

      navigate("/dashboard");
    } catch (error) {
      console.error("❌ Error deleting task:", error);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <Link to="/dashboard">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {id ? "Edit Task" : "Create New Task"}
          </h1>

          <p className="text-gray-600 mt-2">
            {id
              ? "Update your task details"
              : "Add a new academic task to your planner"}
          </p>
        </div>

        <Card className="border-0 shadow-lg">
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* TASK TITLE */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">
                  Task Title
                </label>

                <Input
                  type="text"
                  placeholder="e.g., Complete Assignment"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      title: e.target.value,
                    })
                  }
                  required
                  className="h-11"
                />
              </div>

              {/* DESCRIPTION */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-700">
                    Description & Notes
                  </label>

                  <span className="text-xs text-gray-500">
                    {formData.description.length}/500
                  </span>
                </div>

                <Textarea
                  placeholder="Add detailed notes about your task..."
                  value={formData.description}
                  onChange={(e) => {
                    if (e.target.value.length <= 500) {
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      });
                    }
                  }}
                  className="min-h-40 resize-none border-gray-300"
                  maxLength={500}
                />
              </div>

              {/* DATE + TIME */}
              <div className="grid md:grid-cols-2 gap-4">

                {/* DUE DATE */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Due Date
                  </label>

                  <Input
                    type="date"
                    value={formData.dueDate}
                    min={today}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dueDate: e.target.value,
                      })
                    }
                    required
                    className="h-11"
                  />
                </div>

                {/* 🔥 DUE TIME */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Due Time
                  </label>

                  <Input
                    type="time"
                    value={formData.dueTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dueTime: e.target.value,
                      })
                    }
                    required
                    className="h-11"
                  />
                </div>
              </div>

              {/* CATEGORY + PRIORITY */}
              <div className="grid md:grid-cols-2 gap-4">

                {/* CATEGORY */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Category
                  </label>

                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Programming">Programming</option>
                    <option value="Database">Database (DBMS)</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Operating System">Operating System</option>
                    <option value="Data Structures">Data Structures</option>
                    <option value="Networking">Computer Networks</option>
                    <option value="Project Work">Project Work</option>
                    <option value="Assignment">Assignment</option>
                    <option value="Exam Preparation">Exam Preparation</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* PRIORITY */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Priority
                  </label>

                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        priority: e.target.value,
                      })
                    }
                    className="w-full h-11 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className="flex-1 h-11 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium"
                >
                  {loading
                    ? "Saving..."
                    : id
                    ? "Update Task"
                    : "Create Task"}
                </Button>

                {id && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="lg"
                    onClick={() => setShowDeleteDialog(true)}
                    className="gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </Button>
                )}
              </div>

            </form>
          </CardContent>
        </Card>
      </div>

      {/* DELETE ALERT */}
      <AlertDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Delete Task
            </AlertDialogTitle>

            <AlertDialogDescription>
              Are you sure you want to delete this task?
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="flex gap-3">
            <AlertDialogCancel>
              Cancel
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}