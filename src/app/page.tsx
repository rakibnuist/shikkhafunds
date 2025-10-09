export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          ShikkhaFunds
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A Next.js application for scholarship management and matching
        </p>
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🎉 Deployment Successful!
          </h2>
          <p className="text-gray-600 mb-6">
            Your ShikkhaFunds application is now live and ready for development.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">✅ GitHub Connected</h3>
              <p className="text-green-600">Repository linked and synced</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-800 mb-2">🚀 Vercel Deployed</h3>
              <p className="text-blue-600">Auto-deployment enabled</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-800 mb-2">⚡ Ready to Build</h3>
              <p className="text-purple-600">Start adding features</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}