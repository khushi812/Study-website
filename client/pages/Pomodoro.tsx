import { useEffect, useState } from "react";
import { Layout } from "../components/Layout";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function Pomodoro() {
  // ⏳ 25 Minutes
  const STUDY_TIME = 25 * 60;

  const [timeLeft, setTimeLeft] = useState(STUDY_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);

  // ⏱ TIMER FORMAT
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(
      secs
    ).padStart(2, "0")}`;
  };

  // 🔔 TIMER LOGIC
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }

    // ✅ SESSION COMPLETED
    if (timeLeft === 0) {
      setIsRunning(false);

      setSessions((prev) => prev + 1);

      // 🔊 SOUND ALERT
      const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
      );

      audio.play();

      // 🔔 BROWSER NOTIFICATION
      if (Notification.permission === "granted") {
        new Notification("⏳ Pomodoro Complete!", {
          body: "Take a short break 🎉",
        });
      }

      // 🚨 ALERT POPUP
      alert(
        "⏳ Pomodoro Session Complete!\nTake a short break 🎉"
      );

      // 🔄 RESET TIMER
      setTimeLeft(STUDY_TIME);
    }

    return () => clearInterval(timer);
  }, [isRunning, timeLeft]);

  // ▶ START
  const handleStart = async () => {
    // 🔔 REQUEST PERMISSION
    if (Notification.permission !== "granted") {
      await Notification.requestPermission();
    }

    setIsRunning(true);
  };

  // ⏸ PAUSE
  const handlePause = () => {
    setIsRunning(false);
  };

  // 🔄 RESET
  const handleReset = () => {
    setIsRunning(false);

    setTimeLeft(STUDY_TIME);
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto py-10">

        {/* TITLE */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900">
            ⏳ Pomodoro Timer
          </h1>

          <p className="text-gray-600 mt-2">
            Stay focused and boost your productivity
          </p>
        </div>

        {/* TIMER CARD */}
        <Card className="shadow-xl border-0">
          <CardContent className="py-12 flex flex-col items-center">

            {/* TIMER */}
            <div className="text-7xl font-bold text-blue-600 mb-8">
              {formatTime(timeLeft)}
            </div>

            {/* STATUS */}
            <div className="mb-6">
              {isRunning ? (
                <span className="text-green-600 font-medium">
                  🟢 Focus Session Running
                </span>
              ) : (
                <span className="text-gray-500 font-medium">
                  ⏸ Timer Paused
                </span>
              )}
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">

              {!isRunning ? (
                <Button
                  onClick={handleStart}
                  className="bg-green-600 hover:bg-green-700 text-white px-6"
                >
                  ▶ Start
                </Button>
              ) : (
                <Button
                  onClick={handlePause}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-6"
                >
                  ⏸ Pause
                </Button>
              )}

              <Button
                onClick={handleReset}
                variant="outline"
                className="px-6"
              >
                🔄 Reset
              </Button>
            </div>

            {/* SESSION COUNT */}
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Completed Sessions
              </p>

              <h2 className="text-3xl font-bold text-purple-600">
                {sessions}
              </h2>
            </div>

          </CardContent>
        </Card>

        {/* INFO */}
        <div className="mt-8 text-center text-gray-500">
          <p>
            💡 Study for 25 minutes, then take a short break.
          </p>
        </div>

      </div>
    </Layout>
  );
}