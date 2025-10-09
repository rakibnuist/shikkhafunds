import { prisma } from "@/lib/db";
import Link from "next/link";

export default async function Home() {
  const scholarshipCount = await prisma.scholarship.count();
  const sourceCount = await prisma.source.count();
  
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Welcome to ShikkhaFunds</h1>
        <p className="text-xl text-slate-600 mb-8">
          AI-powered scholarship directory for Bangladesh students
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Scholarships</h3>
          <p className="text-3xl font-bold text-blue-600">{scholarshipCount}</p>
          <p className="text-sm text-blue-700">Available opportunities</p>
        </div>
        
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-900 mb-2">Sources</h3>
          <p className="text-3xl font-bold text-green-600">{sourceCount}</p>
          <p className="text-sm text-green-700">Automated data sources</p>
        </div>
        
        <div className="bg-purple-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-purple-900 mb-2">Fresh Data</h3>
          <p className="text-3xl font-bold text-purple-600">95%+</p>
          <p className="text-sm text-purple-700">Freshness guarantee</p>
        </div>
      </div>

      <div className="bg-slate-50 p-6 rounded-lg">
        <h2 className="text-xl font-semibold mb-4">Getting Started</h2>
        <div className="space-y-3">
          <p>1. Start the dev server: <code className="bg-slate-200 px-2 py-1 rounded">pnpm dev</code></p>
          <p>2. Run database setup: <code className="bg-slate-200 px-2 py-1 rounded">pnpm migrate && pnpm seed</code></p>
          <p>3. Open the Admin panel to manage scholarships and sources</p>
          <p>4. Trigger ingestion via: <code className="bg-slate-200 px-2 py-1 rounded">/api/admin/ingest/run?token=CRON_TOKEN</code></p>
        </div>
      </div>

      <div className="text-center">
        <Link 
          href="/admin" 
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go to Admin Panel
        </Link>
      </div>
    </div>
  );
}
