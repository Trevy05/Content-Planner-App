"use client";

type FormErrors = {
  title?: string[];
  platform?: string[];
  status?: string[];
  scheduledDate?: string[];
  notes?: string[];
  _form?: string[];
};

type FormValues = {
  title?: string;
  platform?: string;
  status?: string;
  scheduledDate?: string;
  notes?: string;
};

type ContentIdeaFormProps = {
  state: {
    errors?: FormErrors;
    values?: FormValues;
  };
  formAction: (formData: FormData) => void;
  isPending: boolean;
  submitLabel: string;
  pendingLabel: string;
  deleteAction?: string | ((formData: FormData) => void);
};

export default function ContentIdeaForm({
  state,
  formAction,
  isPending,
  submitLabel,
  pendingLabel,
  deleteAction,
}: ContentIdeaFormProps) {
  return (
    <form action={formAction} className="mt-8 space-y-6">
      {state.errors?._form?.length ? (
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.errors._form[0]}
        </div>
      ) : null}

      <div>
        <label htmlFor="title" className="block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={state.values?.title ?? ""}
          className="mt-2 w-full rounded-lg border px-3 py-2"
          placeholder="Example: 5 Next.js mistakes beginners make"
          disabled={isPending}
        />
        {state.errors?.title?.length ? (
          <p className="mt-2 text-sm text-red-600">{state.errors.title[0]}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="platform" className="block text-sm font-medium">
          Platform
        </label>
        <select
          id="platform"
          name="platform"
          defaultValue={state.values?.platform ?? ""}
          className="mt-2 w-full rounded-lg border px-3 py-2"
          disabled={isPending}
        >
          <option value="" disabled>
            Select a platform
          </option>
          <option value="YOUTUBE">YouTube</option>
          <option value="INSTAGRAM">Instagram</option>
          <option value="TIKTOK">TikTok</option>
          <option value="BLOG">Blog</option>
        </select>
        {state.errors?.platform?.length ? (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.platform[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="status" className="block text-sm font-medium">
          Status
        </label>
        <select
          id="status"
          name="status"
          defaultValue={state.values?.status ?? "IDEA"}
          className="mt-2 w-full rounded-lg border px-3 py-2"
          disabled={isPending}
        >
          <option value="IDEA">Idea</option>
          <option value="SCRIPTING">Scripting</option>
          <option value="FILMING">Filming</option>
          <option value="EDITING">Editing</option>
          <option value="POSTED">Posted</option>
        </select>
        {state.errors?.status?.length ? (
          <p className="mt-2 text-sm text-red-600">{state.errors.status[0]}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="scheduledDate" className="block text-sm font-medium">
          Scheduled Date
        </label>
        <input
          id="scheduledDate"
          name="scheduledDate"
          type="date"
          defaultValue={state.values?.scheduledDate ?? ""}
          className="mt-2 w-full rounded-lg border px-3 py-2"
          disabled={isPending}
        />
        {state.errors?.scheduledDate?.length ? (
          <p className="mt-2 text-sm text-red-600">
            {state.errors.scheduledDate[0]}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium">
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={5}
          defaultValue={state.values?.notes ?? ""}
          className="mt-2 w-full rounded-lg border px-3 py-2"
          placeholder="Add details, hook ideas, captions, reminders..."
          disabled={isPending}
        />
        {state.errors?.notes?.length ? (
          <p className="mt-2 text-sm text-red-600">{state.errors.notes[0]}</p>
        ) : null}
      </div>

      <div className="flex items-center justify-between">
        {deleteAction ? (
          <button
            type="submit"
            formAction={deleteAction}
            onClick={(e) => {
              const confirmed = window.confirm(
                "Are you sure you want to delete this content idea?",
              );

              if (!confirmed) {
                e.preventDefault();
              }
            }}
            disabled={isPending}
            className="rounded-lg border border-red-300 px-4 py-2 text-red-600"
          >
            Delete
          </button>
        ) : (
          <div />
        )}

        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-black text-white px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isPending && (
            <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          )}
          {isPending ? pendingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}
