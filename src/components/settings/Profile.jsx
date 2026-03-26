import SettingsSection from "./SettingsSection";
import { Pencil, User } from "lucide-react";

function Profile() {
  return (
    <SettingsSection icon={User} title={"Profile"} delay={0.1}>
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
         <div className="flex items-start gap-3 min-w-0 flex-1">
        {/*User Badge */}
        <div className="bg-gradient-to-br from-violet-500 to-violet-700 flex justify-center items-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl gap-4 font-semibold tracking-wide text-base flex-shrink-0 text-white shadow-[0_0_16px_rgba(139,92,246,0.3)]">
          J
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
          <h3 className="text-base font-medium text-slate-200 truncate">
            John Doe
          </h3>
          <span className="px-2 py-0.5 bg-violet-500/10 border border-violet-500/25 text-xs rounded-full text-slate-200 whitespace-nowrap">Admin</span>
          </div>
          <p className="text-xs text-gray-400 mt-1 truncate">johndoe@metric.io</p>
        </div>
         </div>
        <button className="flex items-center justify-center gap-2 px-5 h-auto py-2.5 bg-violet-500/10 border border-violet-500/30 text-violet-400 text-sm font-medium hover:bg-violet-500/15 transition rounded-lg">
          <Pencil size={12} />
          Edit Profile
        </button>
      </div>
    </SettingsSection>
  );
}

export default Profile;
