import { RichTextEditor } from "./components/RichTextEditor";

function App() {
  return (
    <div className="print:bg-white">
      <RichTextEditor />

      {/* Print footer - only visible when printing */}
      <div className="hidden print:block fixed bottom-4 right-4 text-xs text-gray-500 flex items-center gap-1">
        <span>Produced by</span>
        <svg width="60" height="12" viewBox="0 0 60 12" className="inline">
          <text x="0" y="9" fontSize="8" fill="currentColor" fontWeight="bold">
            QRable
          </text>
        </svg>
      </div>
    </div>
  );
}

export default App;
