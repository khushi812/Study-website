import {
  collection,
  onSnapshot,
  query,
  where,
  updateDoc,
  doc,
  addDoc,
  deleteDoc,
  Timestamp
} from "firebase/firestore";

import { db } from "./firebase";

// Type
export type DemoTask = {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  category: string;
  priority: string;
  status: "pending" | "completed";
  userId: string;
};

// 🔥 FETCH TASKS
export const subscribeToTasks = (userId: string, callback: (tasks: DemoTask[]) => void) => {
  if (!userId) {
    console.error("❌ No userId");
    return () => {};
  }

const q = collection(db, "tasks");
  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map((docItem) => {
      const data = docItem.data();

      return {
        id: docItem.id,
        title: data.title || "",
        description: data.description || "",
        dueDate: data.dueDate?.toDate?.() || new Date(),
        category: data.category || "",
        priority: data.priority || "",
        status: data.status || "pending",
        userId: data.userId || "",
      };
    });

    callback(tasks);
  });
};
export const addTask = async (task: any) => {
  try {
    console.log("🔥 Trying to save:", task);

    // 🔥 SIMPLE SAVE (no timestamp, no spread)
    const docRef = await addDoc(collection(db, "tasks"), {
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      category: task.category,
      priority: task.priority,
      status: task.status,
      userId: task.userId,
    });

    console.log("✅ Task added successfully:", docRef.id);

    return true;
  } catch (error: any) {
    console.error("❌ ERROR:", error);
    alert(error.message);   // 🔥 VERY IMPORTANT
    return false;
  }
};
// ✏️ UPDATE
export const updateTask = async (id: string, updatedData: any) => {
  const taskRef = doc(db, "tasks", id);

  if (updatedData.dueDate) {
    updatedData.dueDate = Timestamp.fromDate(new Date(updatedData.dueDate));
  }

  await updateDoc(taskRef, updatedData);
};

// ❌ DELETE
export const deleteTask = async (id: string) => {
  await deleteDoc(doc(db, "tasks", id));
};