import {
  collection,
  onSnapshot,
  query,
  where,
  updateDoc,
  doc,
  deleteDoc,
  Timestamp,
  addDoc,
} from "firebase/firestore";

import { db } from "./firebase";

// ✅ TYPE
export type DemoTask = {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  dueTime?: string; // 🔥 NEW
  category: string;
  priority: string;
  status: "pending" | "completed";
  userId: string;
};

// ✅ FETCH TASKS (FILTER BY USER 🔥)
export const subscribeToTasks = (
  userId: string,
  callback: (tasks: DemoTask[]) => void
) => {
  if (!userId) return () => {};

  const q = query(
    collection(db, "tasks"),
    where("userId", "==", userId)
  );

  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map((docItem) => {
      const data = docItem.data();

      return {
        id: docItem.id,
        title: data.title || "",
        description: data.description || "",
        dueDate: data.dueDate?.toDate?.() || new Date(),
        dueTime: data.dueTime || "", // 🔥 NEW
        category: data.category || "",
        priority: data.priority || "",
        status: data.status || "pending",
        userId: data.userId || "",
      };
    });

    callback(tasks);
  });
};

// ✅ ADD TASK (FIRESTORE SAVE)
export const addTask = async (task: any) => {
  try {
    const docRef = await addDoc(collection(db, "tasks"), {
      title: task.title,
      description: task.description,

      // 🔥 SAVE FULL DATE + TIME
      dueDate: Timestamp.fromDate(task.dueDate),

      dueTime: task.dueTime || "", // 🔥 NEW

      category: task.category,
      priority: task.priority,
      status: task.status,
      userId: task.userId,
    });

    console.log("✅ Task added:", docRef.id);

    return true;
  } catch (error: any) {
    console.error("❌ Error:", error);

    alert(error.message);

    return false;
  }
};

// ✅ UPDATE TASK
export const updateTask = async (
  id: string,
  updatedData: any
) => {
  try {
    const taskRef = doc(db, "tasks", id);

    if (updatedData.dueDate) {
      updatedData.dueDate = Timestamp.fromDate(
        updatedData.dueDate
      );
    }

    await updateDoc(taskRef, updatedData);

    console.log("✅ Task updated");
  } catch (error) {
    console.error("❌ Update error:", error);
  }
};

// ✅ DELETE TASK
export const deleteTask = async (id: string) => {
  try {
    await deleteDoc(doc(db, "tasks", id));

    console.log("✅ Task deleted");
  } catch (error) {
    console.error("❌ Delete error:", error);
  }
};