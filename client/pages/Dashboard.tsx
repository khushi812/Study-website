
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { useAuth } from "@/contexts/AuthContext";

import {
  subscribeToTasks,
  DemoTask,
} from "@/lib/firestoreTasks";

import {
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Calendar,
  TimerReset,
  BrainCircuit,
  BarChart3,
  ArrowRight,
  Flame,
} from "lucide-react";

import { format } from "date-fns";

export default function Dashboard() {

  const { user } = useAuth();

  const [tasks, setTasks] =
    useState<DemoTask[]>([]);

  useEffect(() => {

    if (!user?.uid) return;

    const unsubscribe = subscribeToTasks(
      user.uid,
      (allTasks) => {
        setTasks(allTasks);
      }
    );

    return unsubscribe;

  }, [user]);

  // ✅ COUNTS
  const completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const completionRate =
    tasks.length > 0
      ? Math.round(
          (completedTasks / tasks.length) * 100
        )
      : 0;

  // ✅ TODAY TASKS
  const today = new Date();

  const todayTasks = tasks.filter((task) => {

    const dueDate = new Date(task.dueDate);

    return (
      dueDate.toDateString() ===
        today.toDateString() &&
      task.status === "pending"
    );
  });

  // ✅ UPCOMING TASKS
  const upcomingTasks = tasks.filter((task) => {

    const dueDate = new Date(task.dueDate);

    return (
      dueDate > today &&
      task.status === "pending"
    );
  });

  return (
    <Layout>

      <div className="space-y-8">

      {/* HERO SECTION */}
<div className="rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 lg:p-10 shadow-sm">

  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

    <div>

      <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-slate-900 dark:text-white leading-tight">

        {
          (() => {
            const hour = new Date().getHours();

            if (hour < 12) {
              return "Good Morning,";
            } else if (hour < 17) {
              return "Good Afternoon,";
            } else if (hour < 21) {
              return "Good Evening,";
            } else {
              return "Good Night,";
            }
          })()
        }

        <span className="text-blue-600">
          {" "}
          {user?.displayName || "Student"}
        </span>

      </h1>

      <p className="text-slate-500 dark:text-slate-400 mt-4 text-lg max-w-2xl leading-relaxed">

        Stay productive and manage your academic goals efficiently with your smart study workspace.

      </p>

    </div>

    <Link to="/tasks/new">

      <Button className="h-12 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all duration-300">

        <Plus className="w-4 h-4 mr-2" />

        New Task

      </Button>

    </Link>

  </div>

</div>

       {/* QUICK ACTIONS */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  {/* POMODORO */}
  <Link to="/pomodoro">

    <Card className="group rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">

      <CardContent className="p-7">

        <div className="flex items-start justify-between">

          <div>

            <p className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400">

              Focus Session

            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mt-3">

              Pomodoro

            </h2>

            <p className="text-sm leading-relaxed text-slate-400 mt-4 max-w-[220px]">

              Improve concentration using focused study intervals and productivity sessions.

            </p>

          </div>

          <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">

            <TimerReset className="w-6 h-6 text-orange-500" />

          </div>

        </div>

      </CardContent>

    </Card>

  </Link>

  {/* ANALYTICS */}
  <Link to="/analytics">

    <Card className="group rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">

      <CardContent className="p-7">

        <div className="flex items-start justify-between">

          <div>

            <p className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400">

              Productivity Insights

            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mt-3">

              Analytics

            </h2>

            <p className="text-sm leading-relaxed text-slate-400 mt-4 max-w-[220px]">

              Analyze task completion trends and monitor academic productivity.

            </p>

          </div>

          <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">

            <BarChart3 className="w-6 h-6 text-blue-600" />

          </div>

        </div>

      </CardContent>

    </Card>

  </Link>

  {/* AI PLANNER */}
  <Link to="/ai-timetable">

    <Card className="group rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden">

      <CardContent className="p-7">

        <div className="flex items-start justify-between">

          <div>

            <p className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400">

              Smart Study Planner

            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white mt-3">

              AI Planner

            </h2>

            <p className="text-sm leading-relaxed text-slate-400 mt-4 max-w-[220px]">

              Generate intelligent study schedules with AI-powered planning.

            </p>

          </div>

          <div className="w-14 h-14 rounded-2xl bg-purple-50 dark:bg-purple-500/10 flex items-center justify-center">

            <BrainCircuit className="w-6 h-6 text-purple-600" />

          </div>

        </div>

      </CardContent>

    </Card>

  </Link>

</div>

{/* ANALYTICS */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

  {/* COMPLETION RATE */}
  <Card className="rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">

    <CardContent className="p-7">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">

            Completion Rate

          </p>

          <h2 className="text-5xl font-semibold tracking-tight text-slate-900 dark:text-white mt-4">

            {completionRate}%

          </h2>

        </div>

        <div className="px-3 py-1 rounded-full bg-green-50 dark:bg-green-500/10 text-green-600 text-sm font-medium">

          +12%

        </div>

      </div>

      <div className="mt-7 w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">

        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-700"
          style={{
            width: `${completionRate}%`,
          }}
        />

      </div>

      <p className="text-sm text-slate-500 dark:text-slate-400 mt-4">

        {completedTasks} of {tasks.length} tasks completed successfully

      </p>

    </CardContent>

  </Card>

          {/* PRIORITY */}
<Card className="rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all duration-300">

  <CardContent className="p-7">

    {/* HEADER */}
    <div className="flex items-center justify-between mb-7">

      <div>

        <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">

          Tasks by Priority

        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">

          Overview of task priority distribution

        </p>

      </div>

      <div className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">

        Live Status

      </div>

    </div>

    {/* PRIORITY LIST */}
    <div className="space-y-5">

      {[
        {
          label: "High",
          color: "bg-red-500",
          bg: "bg-red-50 dark:bg-red-500/10",
          text: "text-red-600",
          count: tasks.filter(
            (task) => task.priority === "high"
          ).length,
        },

        {
          label: "Medium",
          color: "bg-amber-500",
          bg: "bg-amber-50 dark:bg-amber-500/10",
          text: "text-amber-600",
          count: tasks.filter(
            (task) => task.priority === "medium"
          ).length,
        },

        {
          label: "Low",
          color: "bg-emerald-500",
          bg: "bg-emerald-50 dark:bg-emerald-500/10",
          text: "text-emerald-600",
          count: tasks.filter(
            (task) => task.priority === "low"
          ).length,
        },
      ].map((item) => (

        <div
          key={item.label}
          className="flex items-center justify-between rounded-2xl border border-slate-100 dark:border-slate-800 p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-300"
        >

          <div className="flex items-center gap-4">

            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.bg}`}>

              <div
                className={`w-3 h-3 rounded-full ${item.color}`}
              />

            </div>

            <div>

              <p className="font-medium text-slate-900 dark:text-white">

                {item.label} Priority

              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">

                Active tasks

              </p>

            </div>

          </div>

          <div className="text-right">

            <h3 className={`text-2xl font-semibold ${item.text}`}>

              {item.count}

            </h3>

          </div>

        </div>
      ))}

    </div>

  </CardContent>

</Card>
       {/* STUDY STREAK */}
<Card className="rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all duration-300">

  <CardContent className="p-7 h-full flex flex-col justify-between">

    {/* HEADER */}
    <div className="flex items-start justify-between">

      <div>

        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">

          Study Streak

        </p>

        <h2 className="text-5xl font-semibold tracking-tight text-orange-500 mt-4">

          {completedTasks}

        </h2>

        <p className="text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed">

          Consecutive productive study sessions completed successfully.

        </p>

      </div>

      <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-500/10 flex items-center justify-center">

        <Flame className="w-6 h-6 text-orange-500" />

      </div>

    </div>

    {/* FOOTER */}
    <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">

      <div>

        <p className="text-xs text-slate-500 dark:text-slate-400">

          Performance Status

        </p>

        <h4 className="text-base font-semibold text-slate-900 dark:text-white mt-1">

          Excellent Consistency

        </h4>

      </div>

      <div className="px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-600 text-sm font-medium">

        Active

      </div>

    </div>

  </CardContent>

</Card>
        </div>

        {/* STATS CARDS */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

  {[
    {
      label: "Today's Tasks",
      value: todayTasks.length,
      icon: Clock,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-500/10",
      border: "border-blue-100 dark:border-blue-500/20",
    },

    {
      label: "Upcoming",
      value: upcomingTasks.length,
      icon: AlertCircle,
      color: "text-violet-600",
      bg: "bg-violet-50 dark:bg-violet-500/10",
      border: "border-violet-100 dark:border-violet-500/20",
    },

    {
      label: "Completed",
      value: completedTasks,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50 dark:bg-emerald-500/10",
      border: "border-emerald-100 dark:border-emerald-500/20",
    },

    {
      label: "Pending",
      value: pendingTasks,
      icon: Calendar,
      color: "text-orange-600",
      bg: "bg-orange-50 dark:bg-orange-500/10",
      border: "border-orange-100 dark:border-orange-500/20",
    },
  ].map((item) => (

    <Card
      key={item.label}
      className={`group relative overflow-hidden rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
    >

      {/* TOP ACCENT */}
      <div className={`absolute top-0 left-0 w-full h-1 ${item.bg}`} />

      <CardContent className="p-7">

        <div className="flex items-start justify-between">

          {/* LEFT */}
          <div>

            <p className="text-sm font-medium tracking-wide text-slate-500 dark:text-slate-400">

              {item.label}

            </p>

            <h2 className="text-5xl font-semibold tracking-tight text-slate-900 dark:text-white mt-4">

              {item.value}

            </h2>

            <p className="text-sm text-slate-400 dark:text-slate-500 mt-3">

              Updated in real-time

            </p>

          </div>

          {/* ICON */}
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${item.border} ${item.bg} shadow-sm`}
          >

            <item.icon className={`w-6 h-6 ${item.color}`} />

          </div>

        </div>

      </CardContent>

    </Card>
  ))}

</div>

 {/* TODAY TASKS */}
<div>

  {/* HEADER */}
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

    <div>

      <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">

        Today's Tasks

      </h2>

      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">

        Stay organized and track your daily productivity

      </p>

    </div>

    <Link to="/tasks">

      <Button
        variant="outline"
        className="rounded-xl border-slate-200 dark:border-slate-700 gap-2 hover:bg-slate-50 dark:hover:bg-slate-800"
      >

        View All

        <ArrowRight className="w-4 h-4" />

      </Button>

    </Link>

  </div>

  {/* TASK LIST */}
  <div className="space-y-5">

    {todayTasks.length > 0 ? (

      todayTasks.map((task) => (

        <Card
          key={task.id}
          className="group rounded-3xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >

          <CardContent className="p-7">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

              {/* LEFT */}
              <div className="flex-1">

                <div className="flex items-start gap-4">

                  {/* STATUS DOT */}
                  <div className="mt-2 w-3 h-3 rounded-full bg-blue-500" />

                  <div>

                    <h3 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">

                      {task.title}

                    </h3>

                    <p className="text-slate-500 dark:text-slate-400 mt-2 leading-relaxed max-w-2xl">

                      {task.description}

                    </p>

                    {/* BADGES */}
                    <div className="flex flex-wrap gap-3 mt-5">

                      <Badge className="rounded-full bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 border-0 px-4 py-1">

                        {task.category}

                      </Badge>

                      <Badge
                        variant="outline"
                        className="rounded-full border-slate-300 dark:border-slate-700 px-4 py-1 capitalize"
                      >

                        {task.priority}

                      </Badge>

                    </div>

                  </div>

                </div>

              </div>

              {/* RIGHT */}
              <div className="lg:text-right">

                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">

                  Due Date

                </p>

                <h4 className="text-lg font-semibold text-slate-900 dark:text-white mt-2">

                  {format(
                    new Date(task.dueDate),
                    "dd MMM yyyy"
                  )}

                </h4>

                <p className="text-sm text-slate-400 mt-1">

                  Scheduled Task

                </p>

              </div>

            </div>

          </CardContent>

        </Card>
      ))

    ) : (

      <Card className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">

        <CardContent className="p-14 text-center">

          <div className="max-w-md mx-auto">

            <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-5">

              <CheckCircle2 className="w-7 h-7 text-slate-400" />

            </div>

            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">

              No Tasks for Today

            </h3>

            <p className="text-slate-500 dark:text-slate-400 mt-2">

              You're all caught up. Add new tasks to stay productive.

            </p>

          </div>

        </CardContent>

      </Card>
    )}

  </div>

</div>

      </div>

    </Layout>
  );
}

