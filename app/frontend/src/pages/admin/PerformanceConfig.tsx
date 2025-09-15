export default function PerformanceConfig(){
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Performance — Configuration</h1>
      <p className="text-gray-600">UI placeholder. Define review templates, topics and rating scales.</p>
      <div className="rounded border p-4">
        <h2 className="font-medium mb-2">Default Topics</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700">
          <li>Quality & Accuracy</li>
          <li>Communication</li>
          <li>Collaboration</li>
          <li>Delivery & Deadlines</li>
        </ul>
      </div>
    </div>
  );
}
