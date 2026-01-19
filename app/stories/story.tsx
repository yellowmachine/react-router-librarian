import { Link, useParams } from "react-router";
import ButtonStory from "./components/button";
import CardStory from "./components/card";

const storyComponents: Record<string, React.ComponentType> = {
  button: ButtonStory,
  card: CardStory,
};

export default function Story() {
  const { componentName } = useParams();
  const StoryComponent = componentName
    ? storyComponents[componentName]
    : null;

  if (!StoryComponent) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/stories"
            className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
          >
            ← Back to stories
          </Link>
          <h1 className="text-4xl font-bold text-red-600">Story not found</h1>
          <p className="text-gray-600 mt-2">
            Component "{componentName}" does not exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/stories"
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to stories
        </Link>
        <StoryComponent />
      </div>
    </div>
  );
}
