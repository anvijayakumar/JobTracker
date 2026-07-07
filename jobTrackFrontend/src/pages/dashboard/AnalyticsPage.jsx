import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getAnalytics } from "../../services/analyticsService";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

const AnalyticsPage = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const statusCounts = analytics?.statusCounts || {};
  const conversionRates = analytics?.conversionRates || {};

  const statusData = [
    {
      name: "Wishlist",
      value: statusCounts.WISHLIST || 0,
    },
    {
      name: "Applied",
      value: statusCounts.APPLIED || 0,
    },
    {
      name: "Interview",
      value: statusCounts.INTERVIEW || 0,
    },
    {
      name: "Offer",
      value: statusCounts.OFFER || 0,
    },
    {
      name: "Rejected",
      value: statusCounts.REJECTED || 0,
    },
  ];
  const COLORS = ["#6366F1", "#0F172A", "#F59E0B", "#10B981", "#EF4444"];

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const data = await getAnalytics();

      console.log(data);

      setAnalytics(data);
    } catch (error) {
      console.error("Analytics fetch failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">Analytics</h1>
        <p className="text-slate-500 mb-8">Track your job search performance</p>

        {loading ? (
          <p>Loading analytics...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-6">
              {/* PIE CHART */}

              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                  Job Status Distribution
                </h2>

                <div className="h-87.5">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusData}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={120}
                        label
                      >
                        {statusData.map((entry, index) => (
                          <Cell
                            key={index}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;
