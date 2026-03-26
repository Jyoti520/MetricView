import {  Trash2 } from 'lucide-react'
import SettingsSection from './SettingsSection'

function DangerZone() {
  return (
    <SettingsSection icon={Trash2} title="Danger Zone" delay={0.4} danger>
      <p className="text-sm text-gray-400 mb-5 max-w-md">
        These actions are irreversible Please proceed with caution.
      </p>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between p-4 rounded-xl border border-white/5 bg-white/[0.02]">
          <div>
            <p className="text-sm font-medium text-gray-300">Export Data</p>
            <p className="text-xs text-gray-600 mt-0.5">
              Download all your data as CSV
            </p>
          </div>
          <button className="px-3 py-1.5 rounded-lg text-xs font-medium border border-white/10 text-gray-400 hover:bg-white/5 transition">
            Export
          </button>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between p-4 rounded-xl border border-red-500/20 bg-red-500/5">
          <div>
            <p className="text-sm font-medium text-red-400">Delete Account</p>
            <p className="text-xs text-gray-600 mt-0.5">
              Permanently delete your account and all data
            </p>
          </div>
          <button
            className="flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-medium
             bg-red-500 text-white hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </SettingsSection>
  );
}

export default DangerZone