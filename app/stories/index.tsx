import { Link } from "react-router";

const stories = [
  { name: "button", title: "Button Component" },
  { name: "card", title: "Card Component" },
];

export default function StoriesIndex() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Component Stories</h1>
        <p className="text-gray-600 mb-8">
          Development-only component showcase
        </p>

        <div className="grid gap-4">
          {stories.map((story) => (
            <Link
              key={story.name}
              to={`/stories/${story.name}`}
              className="block p-6 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {story.title}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                /stories/{story.name}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> This page is only available in development
            mode and will not be included in production builds.
          </p>
        </div>
      </div>
    </div>
  );
}
