export default function Home() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-orange-100">
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="mb-8">
          <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
            🟢 Live & Auto-Deploying
          </span>
          <h1 className="text-7xl font-bold text-gray-900 mb-4">
            ShikkhaFunds
          </h1>
          <p className="text-2xl text-gray-700 mb-2">
            Advanced Scholarship Management Platform
          </p>
          <p className="text-lg text-gray-500">
            Built with Next.js • Deployed on Vercel • Updated {currentDate}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 border border-gray-100">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6">
            🚀 Auto-Deployment Test Successful!
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Your ShikkhaFunds application is now live with continuous deployment from GitHub.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-xl border border-green-200 hover:shadow-lg transition-all duration-300">
              <h3 className="font-bold text-green-800 mb-3 text-lg">✅ GitHub Connected</h3>
              <p className="text-green-700">Repository synced and version controlled</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-cyan-100 p-6 rounded-xl border border-blue-200 hover:shadow-lg transition-all duration-300">
              <h3 className="font-bold text-blue-800 mb-3 text-lg">🚀 Vercel Deployed</h3>
              <p className="text-blue-700">Auto-deployment on every push</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-xl border border-purple-200 hover:shadow-lg transition-all duration-300">
              <h3 className="font-bold text-purple-800 mb-3 text-lg">⚡ Ready to Build</h3>
              <p className="text-purple-700">Start adding features and functionality</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">📊 Deployment Status</h3>
            <div className="flex items-center justify-center space-x-4 text-sm">
              <span className="flex items-center">
                <span className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                Building: Success
              </span>
              <span className="flex items-center">
                <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                Version: 1.0.0
              </span>
              <span className="flex items-center">
                <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
                Last Deploy: {currentDate}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">🔗 Quick Links</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="#" className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              <div className="text-center">
                <div className="text-2xl mb-2">📚</div>
                <div className="font-semibold">Scholarships</div>
              </div>
            </a>
            <a href="#" className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              <div className="text-center">
                <div className="text-2xl mb-2">🎯</div>
                <div className="font-semibold">Matching</div>
              </div>
            </a>
            <a href="#" className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4 rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              <div className="text-center">
                <div className="text-2xl mb-2">⚙️</div>
                <div className="font-semibold">Admin</div>
              </div>
            </a>
            <a href="#" className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
              <div className="text-center">
                <div className="text-2xl mb-2">📊</div>
                <div className="font-semibold">Analytics</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}