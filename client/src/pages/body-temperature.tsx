import Sidebar from "@/components/sidebar";
import { BodyTemperatureChart } from "@/features/body-temperature/BodyTemperatureChart";
import { useAuth } from "@/hooks/useAuth";

/**
 * Body Temperature page — routed at /body-temperature.
 * Story: MVWICA-8 (T047)
 */
export default function BodyTemperaturePage() {
  const { user } = useAuth();

  if (!user) return null;

  // Use the authenticated user's Keycloak sub as the userId
  const userId = user.sub ?? user.id ?? user.email;

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8">
          <div className="mb-6">
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Body Temperature</h1>
            <p className="text-slate-600">Track your temperature readings over time</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <BodyTemperatureChart userId={userId} />
          </div>
        </div>
      </main>
    </div>
  );
}

// Made with Bob
