import { useEffect, useMemo, useState } from "react";

import { Layout } from "../components/Layout";
import { Card, CardContent } from "../components/ui/card";

import { useAuth } from "../contexts/AuthContext";
import { subscribeToTasks } from "../lib/firestoreTasks";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

export default function Analytics() {

  const { user } = useAuth();

  const [tasks, setTasks] =
    useState<any[]>([]);

  useEffect(() => {

    if (!user) return;

    const unsubscribe =
      subscribeToTasks(
        user.uid,
        (allTasks) => {

          setTasks(allTasks);
        }
      );

    return unsubscribe;

  }, [user]);

  // TOTALS
  const totalTasks =
    tasks.length;

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "completed"
    ).length;

  const pendingTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "pending"
    ).length;

  const completionRate =
    totalTasks > 0
      ? Math.round(
          (completedTasks /
            totalTasks) *
            100
        )
      : 0;

  // PIE CHART
  const pieData = [
    {
      name: "Completed",
      value: completedTasks,
    },
    {
      name: "Pending",
      value: pendingTasks,
    },
  ];

  // CATEGORY ANALYSIS
  const categoryData =
    useMemo(() => {

      const categories: {
        [key: string]: number;
      } = {};

      tasks.forEach((task) => {

        categories[
          task.category
        ] =
          (categories[
            task.category
          ] || 0) + 1;
      });

      return Object.entries(
        categories
      ).map(
        ([name, tasks]) => ({
          name,
          tasks,
        })
      );

    }, [tasks]);

  // WEEKLY DATA
  const weeklyData = [
    {
      day: "Mon",
      hours: 3,
    },
    {
      day: "Tue",
      hours: 5,
    },
    {
      day: "Wed",
      hours: 4,
    },
    {
      day: "Thu",
      hours: 6,
    },
    {
      day: "Fri",
      hours: 5,
    },
    {
      day: "Sat",
      hours: 7,
    },
    {
      day: "Sun",
      hours: 2,
    },
  ];

  const cardStyle = `
  rounded-2xl
  border
  border-slate-200
  dark:border-slate-800
  bg-white
  dark:bg-[#111827]
  shadow-sm
  hover:shadow-lg
  transition-all
  duration-300
`;

  return (

    <Layout>

      <div className="space-y-10 min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-[#0f172a] dark:via-[#111827] dark:to-[#1e293b] p-4 md:p-8 rounded-3xl">

     {/* HEADER */}
<div className="flex items-center justify-between">

  <div>

    <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">

      Analytics Dashboard

    </h1>

    <p className="text-slate-500 dark:text-slate-400 mt-2 text-base">

      Track your productivity and study performance

    </p>

  </div>

</div>

     {/* STATS */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

  <Card className={cardStyle}>
    <CardContent className="p-6">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            Total Tasks
          </p>

          <h2 className="text-4xl font-semibold text-slate-900 dark:text-white mt-4">
            {totalTasks}
          </h2>
        </div>

        <span className="text-sm text-green-500 font-medium">
          +12%
        </span>

      </div>

    </CardContent>
  </Card>

  <Card className={cardStyle}>
    <CardContent className="p-6">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            Completed
          </p>

          <h2 className="text-4xl font-semibold text-slate-900 dark:text-white mt-4">
            {completedTasks}
          </h2>
        </div>

        <span className="text-sm text-green-500 font-medium">
          +8%
        </span>

      </div>

    </CardContent>
  </Card>

  <Card className={cardStyle}>
    <CardContent className="p-6">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            Pending
          </p>

          <h2 className="text-4xl font-semibold text-slate-900 dark:text-white mt-4">
            {pendingTasks}
          </h2>
        </div>

        <span className="text-sm text-red-500 font-medium">
          -2%
        </span>

      </div>

    </CardContent>
  </Card>

  <Card className={cardStyle}>
    <CardContent className="p-6">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            Productivity
          </p>

          <h2 className="text-4xl font-semibold text-slate-900 dark:text-white mt-4">
            {completionRate}%
          </h2>
        </div>

        <span className="text-sm text-green-500 font-medium">
          +18%
        </span>

      </div>

    </CardContent>
  </Card>

</div>

   {/* PROGRESS */}
<Card className={cardStyle}>

  <CardContent className="p-6">

    <div className="flex items-center justify-between mb-5">

      <div>

        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">

          Productivity Progress

        </h2>

        <p className="text-sm text-slate-500 mt-1">

          Weekly completion overview

        </p>

      </div>

      <span className="text-2xl font-semibold text-indigo-600">

        {completionRate}%

      </span>

    </div>

    <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">

      <div
        className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 transition-all duration-700"
        style={{
          width: `${completionRate}%`,
        }}
      />

    </div>

  </CardContent>

</Card>

{/* CHARTS */}
<div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

  {/* PIE */}
  <Card className={cardStyle}>

    <CardContent className="p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">

          Task Distribution

        </h2>

        <p className="text-sm text-slate-500 mt-1">

          Completed and pending tasks

        </p>

      </div>

      <div className="h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >

              <Cell fill="#3b82f6" />

              <Cell fill="#cbd5e1" />

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </CardContent>

  </Card>

  {/* CATEGORY */}
  <Card className={cardStyle}>

    <CardContent className="p-6">

      <div className="mb-6">

        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">

          Category Analysis

        </h2>

        <p className="text-sm text-slate-500 mt-1">

          Tasks by category

        </p>

      </div>

      <div className="h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart data={categoryData}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="name"
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            <YAxis
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            <Tooltip />

            <Bar
              dataKey="tasks"
              fill="#3b82f6"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </CardContent>

  </Card>

</div>

{/* WEEKLY */}
<Card className={cardStyle}>

  <CardContent className="p-6">

    <div className="flex items-center justify-between mb-6">

      <div>

        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">

          Weekly Study Analytics

        </h2>

        <p className="text-sm text-slate-500 mt-1">

          Last 7 days study activity

        </p>

      </div>

      <span className="text-sm text-slate-500 font-medium">

        Last 7 Days

      </span>

    </div>

    <div className="h-[320px]">

      <ResponsiveContainer width="100%" height="100%">

        <BarChart data={weeklyData}>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e2e8f0"
          />

          <XAxis
            dataKey="day"
            tick={{
              fill: "#64748b",
              fontSize: 12,
            }}
          />

          <YAxis
            tick={{
              fill: "#64748b",
              fontSize: 12,
            }}
          />

          <Tooltip />

          <Bar
            dataKey="hours"
            fill="#6366f1"
            radius={[8, 8, 0, 0]}
          />

        </BarChart>

      </ResponsiveContainer>

    </div>

  </CardContent>

</Card>

{/* AI INSIGHTS */}
<Card className={cardStyle}>

  <CardContent className="p-6">

    <div className="mb-6">

      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">

        AI Productivity Insights

      </h2>

      <p className="text-sm text-slate-500 mt-1">

        Smart recommendations based on activity

      </p>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4">

        <p className="text-sm text-slate-500">

          Best Productivity Day

        </p>

        <h3 className="text-lg font-semibold mt-2 text-slate-900 dark:text-white">

          Wednesday

        </h3>

      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4">

        <p className="text-sm text-slate-500">

          Most Active Category

        </p>

        <h3 className="text-lg font-semibold mt-2 text-slate-900 dark:text-white">

          Programming

        </h3>

      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4">

        <p className="text-sm text-slate-500">

          Completion Improvement

        </p>

        <h3 className="text-lg font-semibold mt-2 text-green-500">

          +12%

        </h3>

      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4">

        <p className="text-sm text-slate-500">

          Productivity Status

        </p>

        <h3 className="text-lg font-semibold mt-2 text-blue-600">

          Excellent

        </h3>

      </div>

    </div>

  </CardContent>

</Card>

      </div>

    </Layout>
  );
}