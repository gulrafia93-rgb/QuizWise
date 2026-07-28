import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-57px)] flex items-center justify-center px-4">
      <div className="text-center max-w-sm">
        <p className="text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">404</p>
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">Page not found</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          That page doesn't exist. Let's get you back to studying.
        </p>
        <Link
          to="/"
          className="inline-block bg-blue-600 text-white rounded-lg px-6 py-3 font-medium hover:bg-blue-700 transition-colors"
        >
          Back to QuizWise
        </Link>
      </div>
    </div>
  )
}