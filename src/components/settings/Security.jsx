import React, { useState } from 'react'
import SettingsSection from './SettingsSection'
import { Lock } from "lucide-react";
import ToggleSwitch from './ToggleSwitch';

function Security() {
  const [twoFactor, setTwoFactor]=useState(false)
  return (
    <SettingsSection icon={Lock} title={"Security"} delay={0.3}>
      <ToggleSwitch
        label={"Two Factor Authentication"}
        isOn={twoFactor}
        onToggle={() => setTwoFactor(!twoFactor)}
      />
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between py-3">
          <div>
            <p className="text-sm font-medium text-gray-300">Password</p>
            <p className="text-xs text-gray-600 mt-0.5">
              Last changed 30 days ago
            </p>
          </div>
          <button className="px-4 py-2 rounded-lg text-xs font-medium border border-violet-500 text-gray-200 hover:text-white hover:border-violet-500/25 hover:bg-violet-700 transition w-fit">
            Change Password
          </button>
        </div>
    </SettingsSection>
  );
}

export default Security