"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useAdminDashboard } from "@/features/admin/hooks/useAdminDashboard";
import { AdminLogin } from "./AdminLogin";
import { CommentsManager } from "./CommentsManager";
import { SettingsForm } from "./SettingsForm";

type ActiveTab = "comments" | "settings";

export function AdminDashboard() {
  const {
    isAuthenticated,
    messages,
    settings,
    isLoadingData,
    login,
    logout,
    deleteMessage,
    saveSettings,
  } = useAdminDashboard();

  const [activeTab, setActiveTab] = useState<ActiveTab>("comments");

  return (
    <div
      className="min-h-screen flex justify-center items-center flex-col"
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#feecea",
        backgroundImage:
          "linear-gradient(0deg, transparent 24%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 1) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 1) 75%, rgba(255, 255, 255, 1) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255, 255, 255, 1) 25%, rgba(255, 255, 255, 1) 26%, transparent 27%, transparent 74%, rgba(255, 255, 255, 1) 75%, rgba(255, 255, 255, 1) 76%, transparent 77%, transparent), linear-gradient(#feecea, #feecea)",
        backgroundSize: "80px 80px, 80px 80px, auto",
      }}
    >
      <div className="w-[90%] max-w-[800px] my-10 mx-auto">
        {isAuthenticated === null && (
          <div className="bg-white/90 p-10 rounded-[25px] text-center text-[#888]">
            Checking session...
          </div>
        )}

        {isAuthenticated === false && <AdminLogin onLogin={login} />}

        {isAuthenticated === true && (
          <div className="bg-white/90 backdrop-blur-md p-8 sm:p-10 rounded-[25px] shadow-[0_20px_50px_rgba(255,120,130,0.2)] border-2 border-white">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-7">
              <h1
                className="text-[#FF7882] text-4xl sm:text-5xl"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                Manage Comments
              </h1>
              <div className="flex items-center gap-2.5">
                <Link
                  href="/"
                  className="bg-white text-[#FF7882] border-2 border-[#FF7882] px-6 py-2.5 rounded-full text-base transition-all hover:-translate-y-0.5"
                  style={{ fontFamily: "'Sriracha', cursive" }}
                >
                  View Site
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 bg-[#ff4d4d] hover:bg-[#cc0000] text-white px-5 py-2.5 rounded-full text-sm cursor-pointer transition-all shadow-[0_3px_10px_rgba(255,77,77,0.3)]"
                  style={{ fontFamily: "'Sriracha', cursive" }}
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            </div>

            <div className="flex gap-2.5 mb-5 border-b-2 border-[#feecea] pb-2.5">
              {(["comments", "settings"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-[10px] cursor-pointer transition-all border-2 ${
                    activeTab === tab
                      ? "bg-[#FF7882] text-white border-transparent"
                      : "border-transparent text-[#888] hover:border-[#FF7882] hover:text-[#FF7882]"
                  }`}
                  style={{ fontFamily: "'Sriracha', cursive" }}
                >
                  {tab === "comments" ? "Comments" : "Site Settings"}
                </button>
              ))}
            </div>

            {activeTab === "comments" ? (
              <CommentsManager
                messages={messages}
                isLoading={isLoadingData}
                onDelete={deleteMessage}
              />
            ) : (
              <SettingsForm initialSettings={settings} onSave={saveSettings} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
