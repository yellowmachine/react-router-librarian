function Card({
  title,
  description,
  footer,
}: {
  title: string;
  description: string;
  footer?: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
}

export default function CardStory() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Card Component</h1>
        <p className="text-gray-600">
          A flexible card component for displaying content
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-4">Basic Card</h2>
          <Card
            title="Simple Card"
            description="This is a basic card without a footer."
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Card with Footer</h2>
          <Card
            title="Card with Actions"
            description="This card includes a footer section for actions or metadata."
            footer={
              <div className="flex gap-2">
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Learn More
                </button>
                <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                  Dismiss
                </button>
              </div>
            }
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Multiple Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card
              title="Feature One"
              description="Description of the first feature with some details."
              footer={<span className="text-sm text-gray-500">Updated 2h ago</span>}
            />
            <Card
              title="Feature Two"
              description="Description of the second feature with more information."
              footer={<span className="text-sm text-gray-500">Updated 5h ago</span>}
            />
            <Card
              title="Feature Three"
              description="Description of the third feature explaining its benefits."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
