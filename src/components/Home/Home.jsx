import { useState, useEffect } from "react";
import { useClickSocket } from "../../hooks/useClickSocket";

function Home() {
  const [campaignId, setCampaignId] = useState("");
  const [activeCampaignId, setActiveCampaignId] = useState(null);

  const [stats, setStats] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // When user clicks Load Dashboard
  const handleLoadCampaign = () => {
    if (!campaignId.trim()) return;

    setActiveCampaignId(campaignId.trim());
    setStats(null);
    setError(null);
  };

  // Fetch initial report when activeCampaignId changes
  useEffect(() => {
    if (!activeCampaignId) return;

    const fetchInitialStats = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `http://localhost:8080/api/click-stats/${activeCampaignId}/click-stats`
        );

        if (!res.ok) throw new Error("Campaign not found");

        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
        setError("Campaign not found or server error");
      } finally {
        setLoading(false);
      }
    };

    fetchInitialStats();
  }, [activeCampaignId]);

  // 2️⃣ Fetch socket token when campaign changes
  useEffect(() => {
    if (!activeCampaignId) return;

    const fetchToken = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/api/campaigns/${activeCampaignId}/socket-token`
        );

        if (!response.ok) throw new Error("Failed to get token");

        const data = await response.json();
        setToken(data.token);
      } catch (err) {
        console.error("Failed to fetch socket token", err);
      }
    };

    fetchToken();
  }, [activeCampaignId]);

  // 3️⃣ WebSocket real-time updates
  useClickSocket(token, activeCampaignId, (freshStats) => {
    setStats(freshStats);
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          📊 Real-Time Click Dashboard
        </h2>

        {/* Campaign Input */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Enter Campaign ID"
              value={campaignId}
              onChange={(e) => setCampaignId(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleLoadCampaign}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Load Dashboard
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center text-gray-600 mb-6">
            Loading campaign stats...
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Dashboard */}
        {stats && !loading && (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white shadow-lg rounded-2xl p-6">
                <h3 className="text-gray-500 text-sm">Total Clicks</h3>
                <p className="text-3xl font-bold text-blue-600">
                  {stats.totalHits || 0}
                </p>
              </div>

              <div className="bg-white shadow-lg rounded-2xl p-6">
                <h3 className="text-gray-500 text-sm">Unique Visits</h3>
                <p className="text-3xl font-bold text-green-600">
                  {stats.totalVisits || 0}
                </p>
              </div>
            </div>

            {/* Links Table */}
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="p-4 text-sm font-semibold text-gray-600">
                      Link
                    </th>
                    <th className="p-4 text-sm font-semibold text-gray-600">
                      Hits
                    </th>
                    <th className="p-4 text-sm font-semibold text-gray-600">
                      Unique Visits
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.links?.length > 0 ? (
                    stats.links.map((link) => (
                      <tr
                        key={link.linkId}
                        className="border-b hover:bg-gray-50 transition"
                      >
                        <td className="p-4 text-blue-600 underline break-all">
                          {link.url}
                        </td>
                        <td className="p-4 font-semibold">
                          {link.hits}
                        </td>
                        <td className="p-4 font-semibold">
                          {link.visits}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="3"
                        className="p-6 text-center text-gray-500"
                      >
                        No clicks yet...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Home;