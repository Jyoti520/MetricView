import React, { useState } from "react";
import SettingsSection from "./SettingsSection";
import { Pencil, User, X } from "lucide-react";

function Profile() {
  return (
    <SettingsSection icon={User} title={"Profile"} delay={0.1}>
      <div className="flex items-center gap-4">
        {/*User Badge */}
        <div className="bg-gradient-to-r from-violet-500 to-violet-700 flex justify-center items-center w-12 h-12 rounded-xl gap-4 font-semibold tracking-wide text-base flex-shrink-0 text-white shadow-[0_0_16px_rgba(139,92,246,0.3)]">
          J
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-medium text-slate-200">
            John Doe
          </h3>
          <p className="text-xs text-gray-400 mt-1">johndoe@metric.io</p>
          <p className="text-xs text-gray-500 mt-1">Administrator</p>
        </div>

        <button className="flex items-center gap-2 px-4 h-auto sm:w-auto py-2 bg-gray-500/10 border border-gray-500/20 hover:bg-gray-500/20  text-violet-200 text-sm font-medium transition rounded-lg flex-shrink-0">
          <Pencil size={12} />
          Edit
        </button>
      </div>
    </SettingsSection>
  );
}

export default Profile;
