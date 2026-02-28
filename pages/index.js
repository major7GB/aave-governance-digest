import { useState, useEffect } from 'react';

export default function Home() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    fetchProposals();
  }, []);

  async function fetchProposals() {
    setLoading(true);
    try {
      const res = await fetch('/api/search?query=site:governance.aave.com&count=15');
      const data = await res.json();
      
      if (data.results) {
        setProposals(data.results);
        setLastUpdate(new Date().toLocaleString('zh-TW'));
      }
    } catch (error) {
      console.error('Error fetching proposals:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Aave Governance Digest
              </h1>
              <p className="text-gray-400 mt-1">Aave 治理提案中文摘要</p>
            </div>
            <button
              onClick={fetchProposals}
              disabled={loading}
              className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg font-medium transition disabled:opacity-50"
            >
              {loading ? '載入中...' : '🔄 更新'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="text-gray-400 text-sm">提案總數</div>
            <div className="text-2xl font-bold text-cyan-400">{proposals.length}</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="text-gray-400 text-sm">最後更新</div>
            <div className="text-lg font-medium">{lastUpdate || '-'}</div>
          </div>
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="text-gray-400 text-sm">數據來源</div>
            <div className="text-lg font-medium">Brave Search API</div>
          </div>
        </div>

        {/* Proposals List */}
        <section>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            最新提案
          </h2>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 mt-4">正在抓取最新提案...</p>
            </div>
          ) : (
            <div className="space-y-4">
              {proposals.map((proposal, index) => (
                <a
                  key={index}
                  href={proposal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-white/5 hover:bg-white/10 rounded-xl p-5 border border-white/5 hover:border-cyan-500/30 transition group"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium group-hover:text-cyan-400 transition line-clamp-2">
                        {proposal.title}
                      </h3>
                      <p className="text-gray-400 mt-2 text-sm line-clamp-2">
                        {proposal.description}
                      </p>
                      {proposal.published && (
                        <div className="text-xs text-gray-500 mt-3">
                          📅 {proposal.published}
                        </div>
                      )}
                    </div>
                    <span className="text-cyan-400 opacity-0 group-hover:opacity-100 transition">
                      →
                    </span>
                  </div>
                </a>
              ))}

              {proposals.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                  暫無提案資料
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-12 py-6">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>Built with ❤️ for Aave Community</p>
          <p className="mt-1">資料來源：governance.aave.com</p>
        </div>
      </footer>
    </div>
  );
}
