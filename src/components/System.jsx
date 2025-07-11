import React from "react";
import { CheckCircle, Clock } from "lucide-react";
import { Fade } from "react-awesome-reveal";

const stats_Cards = [
  { title: "Background Jobs", value: "6", description: "Queue automation tasks" },
  { title: "System Status", status: "Running", description: "Background automation" },
  { title: "Active Workers", value: "0", description: "Currently available" },
  { title: "Pending Jobs", value: "0", description: "Waiting processing" },
];

const System = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        <Fade direction="up" triggerOnce fraction={0.1}>
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">System Dashboard</h1>
            <p className="text-gray-600">Monitor background automation and system health</p>
          </div>
        </Fade>

        <Fade direction="up" triggerOnce fraction={0.1}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {stats_Cards.map((card, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow border-gray-600 ">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-1">{card.title}</h3>
                    {card.status ? (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                          {card.status}
                        </span>
                      </div>
                    ) : (
                      <div className="text-3xl font-bold text-gray-900">{card.value}</div>
                    )}
                    <p className="text-sm text-gray-500">{card.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Fade>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Fade direction="up" triggerOnce fraction={0.1}>
            <div className="flex flex-col h-full">
              <div className="bg-white rounded-xl shadow h-full">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">Background Automation Tasks</h2>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 justify-between mb-4">
                    <span className="text-sm font-medium text-gray-700">Status:</span>
                    <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">Running</span>
                  </div>

                  <div className="flex gap-2 mb-6">
                    <button className="bg-red-500 text-white px-4 py-2 hover:bg-red-600 cursor-pointer rounded text-sm font-medium">Restart Job</button>
                    <button className="bg-gray-500 text-white hover:bg-gray-600 cursor-pointer px-4 py-2 rounded text-sm font-medium">Stop Jobs</button>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-sm font-medium text-gray-700">Active Tasks</h3>

                    <div className="space-y-3">
                      {[
                        {
                          icon: <Clock className="w-4 h-4 text-orange-500" />,
                          title: "update-worker-availability",
                          desc: "Updates worker status based on business hours"
                        },
                        {
                          icon: <CheckCircle className="w-4 h-4 text-green-500" />,
                          title: "cleanup-expired-jobs",
                          desc: "Removes expired job requests older than 30 days"
                        },
                        {
                          icon: <CheckCircle className="w-4 h-4 text-green-500" />,
                          title: "update-worker-stats",
                          desc: "Updates worker details and statistics"
                        },
                        {
                          icon: <CheckCircle className="w-4 h-4 text-green-500" />,
                          title: "process-notifications",
                          desc: "Background task"
                        },
                        {
                          icon: <CheckCircle className="w-4 h-4 text-green-500" />,
                          title: "generate-notifications",
                          desc: "Background task"
                        },
                        {
                          icon: <CheckCircle className="w-4 h-4 text-green-500" />,
                          title: "update-service-metrics",
                          desc: "Updates service popularity and worker distribution metrics"
                        }
                      ].map((task, i) => (
                        <div key={i} className="flex items-center gap-3">
                          {task.icon}
                          <div>
                            <div className="font-medium text-sm">{task.title}</div>
                            <div className="text-xs text-gray-500">{task.desc}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Fade>

          <Fade direction="up" triggerOnce fraction={0.1}>
            <div className="flex flex-col h-full">
              <div className="bg-white rounded-xl shadow h-full">
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-gray-900">System Health</h2>
                  </div>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Total Users</span>
                      <span className="text-sm font-medium text-gray-500">Completed Jobs</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-gray-900">1</span>
                      <span className="text-2xl font-bold text-gray-900">0</span>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">System Uptime</span>
                      </div>
                      <div className="text-lg font-semibold text-gray-900">9 minutes</div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Last Updated</span>
                      </div>
                      <div className="text-sm text-gray-500">2025-07-07T13:43:32:2B7</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Fade>
        </div>

        {/**Background Automation features */}

        <Fade direction="up" triggerOnce fraction={0.1}>
          <div className="mt-8 bg-white rounded-xl shadow">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900">Background Automation Features</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: "Worker Management",
                    items: [
                      "Automatic availability updates based on business hours",
                      "Real-time worker statistics and ratings compilation",
                      "Performance metrics tracking and reporting"
                    ]
                  },
                  {
                    title: "Job Processing",
                    items: [
                      "Automated cleanup of expired job requests",
                      "Intelligent notification system reminders",
                      "Service popularity metrics updates"
                    ]
                  },
                  {
                    title: "Data Management",
                    items: [
                      "Automatic data cleanup and optimization",
                      "Real-time analytics and reporting",
                      "System health monitoring and alerts"
                    ]
                  },
                  {
                    title: "User Experience",
                    items: [
                      "Proactive notification system",
                      "Automated follow-up reminders",
                      "Dynamic content updates"
                    ]
                  }
                ].map((section, i) => (
                  <div key={i}>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">{section.title}</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      {
                      section.items.map((item, j) => (
                      <li key={j}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Fade>
      </div>
    </div>
  );
};

export default System;
