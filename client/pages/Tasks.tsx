import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { subscribeToTasks, updateTask } from "@/lib/firestoreTasks";
import type { DemoTask } from "@/lib/firestoreTasks";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

import { Layout } from "@/components/Layout";

import {
  Plus,
  Edit2,
  Calendar,
} from "lucide-react";

import { Link } from "react-router-dom";

import { formatDistanceToNow } from "date-fns";

/* 🔔 TASK REMINDER IMPORT */
import {
  requestNotificationPermission,
  checkTaskReminders,
} from "../utils/taskReminder";

export default function Tasks() {

  const { user } = useAuth();

  const [tasks, setTasks] =
    useState<DemoTask[]>([]);

  const [filter, setFilter] =
    useState<
      "all" | "pending" | "completed"
    >("all");

  const [search, setSearch] =
    useState("");

  /* 🔔 REQUEST NOTIFICATION */
  useEffect(() => {

    requestNotificationPermission();

  }, []);

  /* 🔥 FIRESTORE REALTIME TASKS */
  useEffect(() => {

    if (!user) return;

    const unsubscribe =
      subscribeToTasks(
        user.uid,
        (allTasks) => {

          const sorted =
            allTasks.sort(
              (a, b) =>
                a.dueDate.getTime() -
                b.dueDate.getTime()
            );

          setTasks(sorted);
        }
      );

    return unsubscribe;

  }, [user]);

  /* 🔔 TASK REMINDER SYSTEM */
  useEffect(() => {

    if (tasks.length === 0)
      return;

    checkTaskReminders(tasks);

    const interval =
      setInterval(() => {

        checkTaskReminders(tasks);

      }, 60000);

    return () =>
      clearInterval(interval);

  }, [tasks]);

  /* ✅ COMPLETE TASK */
  const handleToggleComplete =
    async (task: DemoTask) => {

      try {

        updateTask(task.id, {
          status:
            task.status ===
            "pending"
              ? "completed"
              : "pending",
        });

      } catch (error) {

        console.error(
          "Error updating task:",
          error
        );
      }
    };

  /* ✅ FILTER + SEARCH */
  const filteredTasks =
    tasks.filter((task) => {

      const matchesStatus =
        filter === "all" ||
        (filter === "pending" &&
          task.status === "pending") ||
        (filter === "completed" &&
          task.status === "completed");

      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      return (
        matchesStatus &&
        matchesSearch
      );
    });

  const pendingCount =
    tasks.filter(
      (t) => t.status === "pending"
    ).length;

  const completedCount =
    tasks.filter(
      (t) =>
        t.status === "completed"
    ).length;

  return (

    <Layout>

      <div className="space-y-8">

        {/* HEADER */}
        <div className="flex justify-between items-start">

          <div>

            <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100">

              All Tasks

            </h1>

            <p className="text-gray-600 dark:text-slate-400 mt-2">

              Manage all your academic tasks in one place

            </p>

          </div>

          <Link to="/tasks/new">

            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white gap-2 shadow-lg shadow-blue-500/20">

              <Plus className="w-4 h-4" />

              Add Task

            </Button>

          </Link>

        </div>

        {/* FILTER BUTTONS */}
        <div className="flex gap-3 flex-wrap">

          <Button
            onClick={() =>
              setFilter("all")
            }
            variant={
              filter === "all"
                ? "default"
                : "outline"
            }
            className={
              filter === "all"
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                : "dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }
          >

            All ({tasks.length})

          </Button>

          <Button
            onClick={() =>
              setFilter("pending")
            }
            variant={
              filter === "pending"
                ? "default"
                : "outline"
            }
            className={
              filter === "pending"
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                : "dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }
          >

            Pending ({pendingCount})

          </Button>

          <Button
            onClick={() =>
              setFilter("completed")
            }
            variant={
              filter ===
              "completed"
                ? "default"
                : "outline"
            }
            className={
              filter ===
              "completed"
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                : "dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            }
          >

            Completed ({completedCount})

          </Button>

        </div>

        {/* SEARCH */}
        <div>

          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="w-full border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />

        </div>

        {/* TASKS */}
        {filteredTasks.length > 0 ? (

          <div className="space-y-5">

            {filteredTasks.map(
              (task) => {

                const isOverdue =
                  new Date(
                    task.dueDate
                  ) < new Date() &&
                  task.status ===
                    "pending";

                return (

                  <Card
                    key={task.id}
                    className={`border transition-all duration-300 shadow-lg shadow-black/20 rounded-2xl hover:scale-[1.01] ${
                      isOverdue
                        ? "bg-red-50 dark:bg-red-950/20 border-red-300 dark:border-red-800"
                        : task.status ===
                          "completed"
                        ? "bg-gray-50 dark:bg-[#1e293b] border-gray-200 dark:border-slate-700"
                        : "bg-white dark:bg-[#1e293b] border-gray-200 dark:border-slate-700"
                    }`}
                  >

                    <CardContent className="pt-6">

                      <div className="flex gap-4 items-start">

                        <Checkbox
                          checked={
                            task.status ===
                            "completed"
                          }
                          onCheckedChange={() =>
                            handleToggleComplete(
                              task
                            )
                          }
                          className="mt-1"
                        />

                        <div className="flex-1">

                          {/* OVERDUE */}
                          {isOverdue && (

                            <span className="text-red-500 text-xs font-bold">

                              ⚠️ Overdue

                            </span>
                          )}

                          <Link
                            to={`/tasks/${task.id}`}
                          >

                            <h3
                              className={`font-semibold text-lg transition-colors ${
                                task.status ===
                                "completed"
                                  ? "line-through text-gray-500 dark:text-slate-500"
                                  : "text-gray-900 dark:text-slate-100 hover:text-blue-500"
                              }`}
                            >

                              {task.title}

                            </h3>

                          </Link>

                          {task.description && (

                            <p
                              className={`text-sm mt-1 ${
                                task.status ===
                                "completed"
                                  ? "text-gray-400 dark:text-slate-500"
                                  : "text-gray-600 dark:text-slate-400"
                              }`}
                            >

                              {task.description}

                            </p>
                          )}

                          {/* BADGES */}
                          <div className="mt-4 flex flex-wrap gap-2 items-center">

                            <Badge
                              variant="outline"
                              className="flex gap-1 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                            >

                              <Calendar className="w-3 h-3" />

                              {formatDistanceToNow(
                                task.dueDate,
                                {
                                  addSuffix: true,
                                }
                              )}

                            </Badge>

                            <Badge
                              variant="outline"
                              className="dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200"
                            >

                              {task.category}

                            </Badge>

                            <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-0">

                              {task.priority}

                            </Badge>

                            {task.status ===
                              "completed" && (

                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-0">

                                Completed

                              </Badge>
                            )}

                          </div>

                        </div>

                        {/* EDIT */}
                        <Link
                          to={`/tasks/${task.id}`}
                        >

                          <Button
                            size="sm"
                            variant="outline"
                            className="dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-100"
                          >

                            <Edit2 className="w-4 h-4" />

                          </Button>

                        </Link>

                      </div>

                    </CardContent>

                  </Card>
                );
              }
            )}

          </div>

        ) : (

          <Card className="border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#1e293b] shadow-lg shadow-black/20 rounded-2xl">

            <CardContent className="pt-6">

              <p className="text-gray-500 dark:text-slate-400 text-center py-12">

                No tasks found

              </p>

            </CardContent>

          </Card>
        )}

      </div>

    </Layout>
  );
}