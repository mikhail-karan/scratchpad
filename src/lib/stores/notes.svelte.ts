import { browser } from '$app/environment';
import type { Note } from '$lib/types';

const STORAGE_KEY = 'svelte-notes-v1';

type NotesState = {
	notes: Note[];
	activeNoteId: string;
	loaded: boolean;
};

export const notesState = $state<NotesState>({
	notes: [],
	activeNoteId: '',
	loaded: false
});

const sortByUpdatedAt = (notes: Note[]): Note[] =>
	[...notes].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

const ensureActiveNote = (): void => {
	if (!notesState.notes.length) {
		notesState.activeNoteId = '';
		return;
	}

	if (!notesState.notes.some((note) => note.id === notesState.activeNoteId)) {
		notesState.activeNoteId = notesState.notes[0].id;
	}
};

const hydrate = (): void => {
	if (!browser || notesState.loaded) {
		return;
	}

	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (raw) {
			const parsed = JSON.parse(raw) as Partial<NotesState>;
			if (Array.isArray(parsed.notes)) {
				notesState.notes = sortByUpdatedAt(parsed.notes as Note[]);
			}
			if (typeof parsed.activeNoteId === 'string') {
				notesState.activeNoteId = parsed.activeNoteId;
			}
		}
	} catch {
		notesState.notes = [];
		notesState.activeNoteId = '';
	}

	ensureActiveNote();
	notesState.loaded = true;

	if (!notesState.notes.length) {
		createNote();
	}
};

hydrate();

let saveTimer: ReturnType<typeof setTimeout> | null = null;

$effect(() => {
	if (!browser || !notesState.loaded) {
		return;
	}

	if (saveTimer) {
		clearTimeout(saveTimer);
	}

	saveTimer = setTimeout(() => {
		localStorage.setItem(
			STORAGE_KEY,
			JSON.stringify({ notes: notesState.notes, activeNoteId: notesState.activeNoteId })
		);
	}, 500);

	return () => {
		if (saveTimer) {
			clearTimeout(saveTimer);
		}
	};
});

export const createNote = (): Note => {
	const now = new Date().toISOString();
	const note: Note = {
		id: crypto.randomUUID(),
		title: 'Untitled note',
		content: '<p></p>',
		createdAt: now,
		updatedAt: now
	};

	notesState.notes = sortByUpdatedAt([note, ...notesState.notes]);
	notesState.activeNoteId = note.id;
	return note;
};

export const updateNote = (id: string, changes: Partial<Pick<Note, 'title' | 'content'>>): void => {
	const note = notesState.notes.find((entry) => entry.id === id);
	if (!note) {
		return;
	}

	if (typeof changes.title === 'string') {
		note.title = changes.title;
	}

	if (typeof changes.content === 'string') {
		note.content = changes.content;
	}

	note.updatedAt = new Date().toISOString();
	notesState.notes = sortByUpdatedAt(notesState.notes);
};

export const deleteNote = (id: string): void => {
	notesState.notes = notesState.notes.filter((note) => note.id !== id);
	ensureActiveNote();
};

export const selectNote = (id: string): void => {
	notesState.activeNoteId = id;
	ensureActiveNote();
};

export const getActiveNote = (): Note | null =>
	notesState.notes.find((note) => note.id === notesState.activeNoteId) ?? null;
