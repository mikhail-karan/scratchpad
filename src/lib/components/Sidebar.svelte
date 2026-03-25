<script lang="ts">
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { createNote, deleteNote, notesState, selectNote } from '$lib/stores/notes';
	import type { Note } from '$lib/types';

	let { mobileOpen = false, onCloseMobile = () => {} } = $props<{
		mobileOpen?: boolean;
		onCloseMobile?: () => void;
	}>();

	let search = $state('');

	const filteredNotes = $derived.by(() => {
		const query = search.trim().toLowerCase();
		if (!query) {
			return notesState.notes;
		}
		return notesState.notes.filter((note) => note.title.toLowerCase().includes(query));
	});

	const onSelect = (id: string): void => {
		selectNote(id);
		onCloseMobile();
	};

	const onCreate = (): void => {
		createNote();
		onCloseMobile();
		if (typeof window !== 'undefined') {
			window.dispatchEvent(new CustomEvent('notes:focus-title'));
		}
	};

	const onDelete = (note: Note): void => {
		if (!confirm(`Delete \"${note.title || 'Untitled note'}\"?`)) {
			return;
		}
		deleteNote(note.id);
	};

	const formatTimestamp = (iso: string): string =>
		new Date(iso).toLocaleString([], {
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
</script>

<aside
	class="fixed inset-y-0 left-0 z-30 w-[280px] border-r border-slate-200 bg-white p-4 transition-transform dark:border-slate-800 dark:bg-slate-950 md:static md:translate-x-0"
	class:-translate-x-full={!mobileOpen}
>
	<div class="mb-4 flex items-center justify-between">
		<h1 class="text-lg font-semibold text-slate-900 dark:text-slate-100">Notes</h1>
		<ThemeToggle />
	</div>

	<button
		type="button"
		onclick={onCreate}
		class="mb-3 w-full rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
	>
		New Note
	</button>

	<input
		type="search"
		bind:value={search}
		placeholder="Search notes"
		class="mb-3 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-500 focus:border-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
	/>

	<div class="space-y-2 overflow-y-auto pb-6">
		{#if filteredNotes.length === 0}
			<p class="rounded-md border border-dashed border-slate-300 px-3 py-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
				No notes found.
			</p>
		{:else}
			{#each filteredNotes as note (note.id)}
				<div
					class={`group rounded-md border p-3 transition ${
						notesState.activeNoteId === note.id
							? 'border-slate-500 bg-slate-100 dark:border-slate-500 dark:bg-slate-900'
							: 'border-slate-300 dark:border-slate-700'
					}`}
				>
					<button type="button" class="w-full text-left" onclick={() => onSelect(note.id)}>
						<p class="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
							{note.title || 'Untitled note'}
						</p>
						<p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
							{formatTimestamp(note.updatedAt)}
						</p>
					</button>
					<button
						type="button"
						onclick={() => onDelete(note)}
						class="mt-2 text-xs text-red-500 opacity-0 transition group-hover:opacity-100"
					>
						Delete
					</button>
				</div>
			{/each}
		{/if}
	</div>
</aside>

{#if mobileOpen}
	<button
		type="button"
		onclick={onCloseMobile}
		class="fixed inset-0 z-20 bg-slate-950/45 md:hidden"
		aria-label="Close sidebar"
	></button>
{/if}
