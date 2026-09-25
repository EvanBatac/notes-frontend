import Spinner from "./Spinner";

export default function NoteCard({ note, onEdit, onDelete, isDeleting, isDisabled }) {
  return (
    <article className="flex min-h-64 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600">Note</span>
        
      </div>
      <h2 className="line-clamp-2 text-xl font-bold tracking-tight text-slate-950">{note.title}</h2>
      <div>
        <p className="mt-3 line-clamp-5 wrap-break-word text-sm leading-6 text-slate-500">
          {note.content}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-end gap-2 border-t border-slate-100 pt-5">
        <button
          type="button"
          disabled={isDisabled}
          className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onEdit}
        >
          Edit
        </button>
        <button
          type="button"
          disabled={isDisabled}
          className="flex min-w-16 items-center justify-center rounded-lg border border-red-100 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={onDelete}
        >
          {isDeleting ? <Spinner className="h-4 w-4" /> : "Delete"}
        </button>
      </div>
    </article>
  );
}
