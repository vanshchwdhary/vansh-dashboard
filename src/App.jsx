import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(false);
  const [loading, setLoading] = useState(true);
  const [repos, setRepos] = useState([]);
  const [langStats, setLangStats] = useState([]);

  const resume = {
    name: "Vansh Phalswal",
    title: "Cyber Security Intern • Developer • ML Enthusiast",
    phone: "+91-7740987700",
    email: "vanshchwdhary@gmail.com",
    github: "vanshchwdhary",
    linkedin: "vanshchwdhary",
    projects: [
      {
        title: "Plant Disease Detector",
        desc: "Deep Learning model (TensorFlow) to classify plant leaf diseases.",
      },
      {
        title: "Financial Assistant Tool",
        desc: "Stock analysis tool with charts and prediction features.",
      },
      {
        title: "Face Recognition Attendance System",
        desc: "OpenCV-based automated attendance system.",
      },
    ],
    skills: [
      "C", "C++", "Java", "Python", "SQL",
      "HTML", "CSS", "JavaScript", "NodeJS", "React",
      "Kali Linux", "Wireshark", "Nmap", "Burp Suite",
      "TensorFlow", "Keras", "Pandas", "NumPy",
    ],
  };

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const resp = await axios.get(`https://api.github.com/users/${resume.github}/repos?per_page=100`);
        const reposData = resp.data;
        setRepos(reposData);

        const langCount = {};
        reposData.forEach(r => {
          if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
        });
        const langArray = Object.keys(langCount).map(k => ({ name: k, count: langCount[k] }));
        setLangStats(langArray);
        await new Promise(res => setTimeout(res, 600));
      } catch (err) {
        console.error("GitHub fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    // apply dark class to body
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [dark]);

  return (
    <div className="min-h-screen flex">
      <aside className="w-72 bg-black text-white p-6 flex-shrink-0">
        <div className="text-center">
          <img src="/images/profile.jpg" alt="profile" className="w-28 h-28 object-cover rounded-lg mx-auto border-2 border-indigo-400" />
          <h2 className="mt-4 text-xl font-semibold">{resume.name}</h2>
          <p className="text-sm opacity-80">{resume.title}</p>
        </div>

        <nav className="mt-8">
          <ul className="space-y-2">
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "skills", label: "Skills" },
              { id: "projects", label: "Projects" },
              { id: "contact", label: "Contact" },
            ].map(item => (
              <li
                key={item.id}
                className={`p-3 rounded-md cursor-pointer hover:bg-indigo-500/40 ${page === item.id ? 'bg-indigo-600/40' : ''}`}
                onClick={() => setPage(item.id)}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6">
          <button
            className="w-full py-2 rounded-md bg-indigo-500/90 hover:bg-indigo-600"
            onClick={() => setDark(d => !d)}
          >
            Toggle Theme
          </button>
        </div>

        <div className="mt-6 text-xs opacity-80">
          <p>GitHub: <a href={`https://github.com/${resume.github}`} className="text-indigo-300">{resume.github}</a></p>
          <p>LinkedIn: <a href={`https://linkedin.com/in/${resume.linkedin}`} className="text-indigo-300">{resume.linkedin}</a></p>
        </div>
      </aside>

      <main className="flex-1 p-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold capitalize">{page}</h1>
          <div className="flex items-center gap-4">
            <div className="text-sm opacity-80">{resume.email}</div>
            <div className="text-sm opacity-80">{resume.phone}</div>
          </div>
        </header>

        <div className="mt-6">
          <AnimatePresence>
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center"
              >
                <motion.div
                  className="w-40 h-40 rounded-xl bg-white/90 dark:bg-black/90 flex items-center justify-center"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                >
                  <div className="text-center">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="9" stroke="#4f46e5" strokeWidth="2" strokeLinecap="round"/>
                      <path d="M12 3v4" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                    <div className="text-sm mt-2 font-medium">Loading dashboard...</div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            {page === "dashboard" && (
              <motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800" whileHover={{ scale: 1.02 }}>
                    <h3 className="font-semibold">Overview</h3>
                    <p className="text-sm opacity-80 mt-2">Experience in security testing, machine learning, and full-stack development.</p>
                  </motion.div>

                  <motion.div className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800" whileHover={{ scale: 1.02 }}>
                    <h3 className="font-semibold">Public Repositories</h3>
                    <p className="text-3xl font-bold mt-2">{repos.length}</p>
                  </motion.div>

                  <motion.div className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800" whileHover={{ scale: 1.02 }}>
                    <h3 className="font-semibold">Top Language</h3>
                    <p className="text-2xl font-bold mt-2">{langStats[0]?.name || "—"}</p>
                  </motion.div>
                </div>

                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <motion.div className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800">
                    <h3 className="font-semibold mb-3">Language Distribution</h3>
                    <div style={{ width: "100%", height: 220 }}>
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={langStats}>
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="count" fill="#4f46e5" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </motion.div>

                  <motion.div className="p-4 rounded-lg shadow-md bg-white dark:bg-gray-800">
                    <h3 className="font-semibold mb-3">Recent Repos</h3>
                    <div className="space-y-3 max-h-56 overflow-auto">
                      {repos.slice(0,6).map(r => (
                        <motion.a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="block p-2 rounded hover:bg-indigo-50 dark:hover:bg-gray-700">
                          <div className="flex justify-between">
                            <div>
                              <div className="font-medium">{r.name}</div>
                              <div className="text-xs opacity-70">{r.description || 'No description'}</div>
                            </div>
                            <div className="text-sm opacity-70">{r.language || '-'}</div>
                          </div>
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.section>
            )}

            {page === "skills" && (
              <motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-xl font-semibold mb-4">Skills</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {resume.skills.map((s, i) => (
                    <motion.div key={i} className="p-3 rounded bg-white dark:bg-gray-800 shadow-sm text-center" whileHover={{ scale: 1.03 }}>
                      {s}
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {page === "projects" && (
              <motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-xl font-semibold mb-4">Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resume.projects.map((p, idx) => (
                    <motion.div key={idx} className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow" whileHover={{ y: -4 }}>
                      <h3 className="font-semibold">{p.title}</h3>
                      <p className="text-sm opacity-80 mt-2">{p.desc}</p>
                      <div className="mt-3 flex gap-2">
                        <a className="text-indigo-600 dark:text-indigo-400 text-sm" href="#">View</a>
                        <a className="text-sm text-gray-500" href="#">Source</a>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {page === "contact" && (
              <motion.section initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <h2 className="text-xl font-semibold mb-4">Contact</h2>
                <div className="p-4 rounded-lg bg-white dark:bg-gray-800 shadow max-w-md">
                  <p><strong>Email:</strong> <a className="text-indigo-600 dark:text-indigo-300" href={`mailto:${resume.email}`}>{resume.email}</a></p>
                  <p className="mt-2"><strong>Phone:</strong> {resume.phone}</p>
                  <p className="mt-2"><strong>GitHub:</strong> <a className="text-indigo-600 dark:text-indigo-300" href={`https://github.com/${resume.github}`} target="_blank" rel="noreferrer">{resume.github}</a></p>

                  <form className="mt-4 space-y-3" onSubmit={(e)=>{e.preventDefault(); alert('Message sent (demo)')}}>
                    <input className="w-full p-2 rounded border" placeholder="Your name" />
                    <input className="w-full p-2 rounded border" placeholder="Your email" />
                    <textarea className="w-full p-2 rounded border" placeholder="Message" rows={4}></textarea>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded">Send Message</button>
                  </form>
                </div>
              </motion.section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
