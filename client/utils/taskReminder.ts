let notifiedTasks = new Set<string>();

export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) {
    console.log("Browser does not support notifications");
    return;
  }

  const permission = await Notification.requestPermission();

  if (permission === "granted") {
    console.log("✅ Notification permission granted");
  }
};

export const showNotification = (
  title: string,
  body: string
) => {
  if (Notification.permission === "granted") {
    new Notification(title, {
      body,
      icon: "/favicon.ico",
    });
  }
};

export const checkTaskReminders = (tasks: any[]) => {
  const now = new Date();

  tasks.forEach((task) => {
    if (task.status === "completed") return;

    const dueDate = new Date(task.dueDate);

    const diff = dueDate.getTime() - now.getTime();

    // ⏰ minutes remaining
    const minutesLeft = Math.floor(diff / (1000 * 60));

    // 🔔 Notify within 60 mins
    if (
      diff > 0 &&
      diff <= 60 * 60 * 1000 &&
      !notifiedTasks.has(task.id)
    ) {
      showNotification(
        "📚 StudyPlanner Reminder",
        `${task.title} is due in ${minutesLeft} minutes!`
      );

      notifiedTasks.add(task.id);
    }
  });
};