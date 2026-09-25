import Spinner from "./Spinner";

export default function NoteCard({ note, onEdit, onDelete, isDeleting, isDisabled }) {
  return (
    <div className="bg-white w-full max-w-md border border-gray-300 rounded-md p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">{note.title}</h1>
      <div>
        <p className="mt-3 text-gray-600 text-base leading-relaxed wrap-break-word">
          {note.content}
        </p>
      </div>

      <div className="flex items-center justify-end gap-2.5 mt-6 pt-4 border-t border-gray-100">
        <button
          type="button"
          disabled={isDisabled}
          className="px-3.5 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-1 transition-colors duration-150 cursor-pointer"
          onClick={onEdit}
        >
          Edit
        </button>
        <button
          type="button"
          disabled={isDisabled}
          className="px-3.5 py-1.5 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50 hover:border-red-300 active:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-200 focus:ring-offset-1 transition-colors duration-150 cursor-pointer"
          onClick={onDelete}
        >
          {isDeleting ? <Spinner className="h-4 w-4" /> : "Delete"}
        </button>
      </div>
    </div>
  );
}
