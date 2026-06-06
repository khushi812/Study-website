import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { Layout } from "../components/Layout";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../lib/firebase";
import { useAuth } from "../contexts/AuthContext";

export default function AITimetable() {

  const { user } = useAuth();

  // ✅ STATES
  const [subjects, setSubjects] = useState("");
  const [studyHours, setStudyHours] = useState("");
  const [weakSubject, setWeakSubject] = useState("");

  const [timetable, setTimetable] = useState<any[]>([]);
  const [savedPlans, setSavedPlans] = useState<any[]>([]);

  // ✅ FETCH SAVED TIMETABLES
  useEffect(() => {
    if (!user) return;

    fetchSavedPlans();
  }, [user]);

  // ✅ FETCH FROM FIREBASE
  const fetchSavedPlans = async () => {

    if (!user) return;

    const q = query(
      collection(db, "aiTimetables"),
      where("userId", "==", user.uid)
    );

    const snapshot = await getDocs(q);

    const plans = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setSavedPlans(plans);
  };

  // 🤖 GENERATE AI TIMETABLE
  const generateTimetable = () => {

    if (!subjects || !studyHours) {
      alert("Please fill all fields");
      return;
    }

    const subjectList = subjects
      .split(",")
      .map((sub) => sub.trim());

    const totalHours = Number(studyHours);

    let generated: any[] = [];

    let currentHour = 9;

    // 🔥 PRIORITY HOURS
    const weakExtraHours = 1;

    const baseHours =
      totalHours / subjectList.length;

    subjectList.forEach((subject, index) => {

      let allocatedHours = baseHours;

      // ✅ WEAK SUBJECT EXTRA TIME
      if (
        weakSubject &&
        subject.toLowerCase() ===
          weakSubject.toLowerCase()
      ) {
        allocatedHours += weakExtraHours;
      }

      // ✅ PRIORITY
      const priority =
        subject.toLowerCase() ===
        weakSubject.toLowerCase()
          ? "High"
          : "Normal";

      // ✅ STUDY SESSION
      generated.push({
        subject,
        time: `${currentHour}:00 AM - ${
          currentHour + 1
        }:00 AM`,
        duration: `${allocatedHours.toFixed(
          1
        )} hrs`,
        priority,
        type:
          priority === "High"
            ? "Weak Subject Focus"
            : "Study Session",
      });

      currentHour++;

      // ☕ BREAK SESSION
      generated.push({
        subject: "☕ Break",
        time: `${currentHour}:00 AM - ${
          currentHour
        }:15 AM`,
        duration: "15 mins",
        priority: "Break",
        type: "Break",
      });
    });

    setTimetable(generated);
  };

  // ✅ SAVE TO FIREBASE
  const saveTimetable = async () => {

    if (!user || timetable.length === 0) {
      alert("Generate timetable first");
      return;
    }

    try {

      await addDoc(
        collection(db, "aiTimetables"),
        {
          userId: user.uid,
          subjects,
          studyHours,
          weakSubject,
          timetable,
          createdAt: new Date(),
        }
      );

      alert("✅ Timetable Saved");

      fetchSavedPlans();

    } catch (error) {
      console.log(error);

      alert("❌ Error saving timetable");
    }
  };

  return (
    <Layout>

      <div className="max-w-7xl mx-auto py-10 space-y-8">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >

          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">

            🤖 Smart AI Timetable Generator

          </h1>

          <p className="text-gray-600 mt-3 text-lg">

            AI-powered productivity planning system

          </p>

        </motion.div>

        {/* INPUT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <Card className="shadow-2xl border-0 rounded-2xl">

            <CardContent className="py-8 space-y-6">

              {/* SUBJECTS */}
              <div className="space-y-2">

                <label className="font-medium">

                  📚 Subjects

                </label>

                <Input
                  placeholder="DBMS, React, Java"
                  value={subjects}
                  onChange={(e) =>
                    setSubjects(e.target.value)
                  }
                  className="h-12"
                />

              </div>

              {/* STUDY HOURS */}
              <div className="space-y-2">

                <label className="font-medium">

                  ⏳ Study Hours

                </label>

                <Input
                  type="number"
                  placeholder="Enter study hours"
                  value={studyHours}
                  onChange={(e) =>
                    setStudyHours(e.target.value)
                  }
                  className="h-12"
                />

              </div>

              {/* WEAK SUBJECT */}
              <div className="space-y-2">

                <label className="font-medium">

                  🔥 Weak Subject

                </label>

                <Input
                  placeholder="Example: Java"
                  value={weakSubject}
                  onChange={(e) =>
                    setWeakSubject(e.target.value)
                  }
                  className="h-12"
                />

              </div>

              {/* BUTTONS */}
              <div className="grid md:grid-cols-2 gap-4">

                <Button
                  onClick={generateTimetable}
                  className="h-12 text-lg bg-gradient-to-r from-blue-500 to-purple-600"
                >
                  🚀 Generate Timetable
                </Button>

                <Button
                  onClick={saveTimetable}
                  className="h-12 text-lg bg-gradient-to-r from-green-500 to-emerald-600"
                >
                  ☁ Save to Firebase
                </Button>

              </div>

            </CardContent>

          </Card>

        </motion.div>

        {/* GENERATED TIMETABLE */}
        {timetable.length > 0 && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >

            <Card className="shadow-2xl border-0 rounded-2xl">

              <CardContent className="py-8">

                <h2 className="text-3xl font-bold text-center mb-8">

                  📅 Smart AI Schedule

                </h2>

                <div className="space-y-5">

                  {timetable.map((item, index) => (

                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                        x: -20,
                      }}
                      animate={{
                        opacity: 1,
                        x: 0,
                      }}
                      transition={{
                        delay: index * 0.1,
                      }}
                      whileHover={{
                        scale: 1.02,
                      }}
                      className={`p-5 rounded-2xl shadow-lg border ${
                        item.type === "Break"
                          ? "bg-yellow-50 border-yellow-300"
                          : item.priority === "High"
                          ? "bg-red-50 border-red-300"
                          : "bg-blue-50 border-blue-200"
                      }`}
                    >

                      <div className="flex flex-col md:flex-row md:justify-between gap-4">

                        <div>

                          <h3 className="text-2xl font-bold text-blue-700">

                            {item.subject}

                          </h3>

                          <p className="text-gray-600 mt-1">

                            ⏰ {item.time}

                          </p>

                        </div>

                        <div className="text-right">

                          <p className="font-bold text-purple-700">

                            {item.duration}

                          </p>

                          <p className="text-sm mt-1">

                            {item.priority} Priority

                          </p>

                        </div>

                      </div>

                    </motion.div>
                  ))}

                </div>

              </CardContent>

            </Card>

          </motion.div>
        )}

        {/* SAVED TIMETABLES */}
        {savedPlans.length > 0 && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >

            <Card className="shadow-2xl border-0 rounded-2xl">

              <CardContent className="py-8">

                <h2 className="text-3xl font-bold text-center mb-8">

                  ☁ Saved Timetables

                </h2>

                <div className="grid md:grid-cols-2 gap-6">

                  {savedPlans.map((plan, index) => (

                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      className="p-5 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 border shadow-md"
                    >

                      <h3 className="text-xl font-bold text-blue-700">

                        📚 {plan.subjects}

                      </h3>

                      <p className="mt-2 text-gray-600">

                        ⏳ {plan.studyHours} hrs/day

                      </p>

                      <p className="mt-1 text-red-500 font-medium">

                        🔥 Weak Subject:
                        {" "}
                        {plan.weakSubject || "None"}

                      </p>

                    </motion.div>
                  ))}

                </div>

              </CardContent>

            </Card>

          </motion.div>
        )}

      </div>

    </Layout>
  );
}