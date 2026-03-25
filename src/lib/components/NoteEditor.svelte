<script lang="ts">
	import { browser } from '$app/environment';
	import Toolbar from '$lib/components/Toolbar.svelte';
	import { getActiveNote, notesState, updateNote } from '$lib/stores/notes';
	import Placeholder from '@tiptap/extension-placeholder';
	import Typography from '@tiptap/extension-typography';
	import StarterKit from '@tiptap/starter-kit';
	import Link from '@tiptap/extension-link';
	import { Editor } from '@tiptap/core';
	import { onMount } from 'svelte';

	let editor = $state<Editor | null>(null);
	let editorElement = $state<HTMLElement | null>(null);
	let titleInput = $state<HTMLInputElement | null>(null);

	const activeNote = $derived(getActiveNote());
	const activeNoteId = $derived(notesState.activeNoteId);

	const updateTitle = (event: Event): void => {
		if (!activeNote) {
			return;
		}
		const target = event.currentTarget as HTMLInputElement;
		updateNote(activeNote.id, { title: target.value });
	};

	const focusTitle = (): void => {
		titleInput?.focus();
		titleInput?.select();
	};

	const promptLink = (): void => {
		if (!editor) {
			return;
		}
		const current = editor.getAttributes('link').href as string | undefined;
		const next = prompt('Enter URL', current ?? 'https://');
		if (next === null) {
			return;
		}
		if (!next.trim()) {
			editor.chain().focus().unsetLink().run();
			return;
		}
		editor.chain().focus().setLink({ href: next.trim() }).run();
	};

	onMount(() => {
		if (!browser || !editorElement) {
			return;
		}

		editor = new Editor({
			element: editorElement,
			extensions: [
				StarterKit,
				Typography,
				Placeholder.configure({
					placeholder: 'Start writing your note...'
				}),
				Link.configure({
					autolink: true,
					openOnClick: false,
					linkOnPaste: true
				})
			],
			content: activeNote?.content ?? '<p></p>',
			onUpdate: ({ editor: nextEditor }) => {
				if (!activeNoteId) {
					return;
				}
				updateNote(activeNoteId, { content: nextEditor.getHTML() });
			}
		});

		const onFocusRequest = (): void => focusTitle();
		const onLinkRequest = (): void => promptLink();

		window.addEventListener('notes:focus-title', onFocusRequest as EventListener);
		window.addEventListener('notes:set-link', onLinkRequest as EventListener);

		return () => {
			window.removeEventListener('notes:focus-title', onFocusRequest as EventListener);
			window.removeEventListener('notes:set-link', onLinkRequest as EventListener);
			editor?.destroy();
			editor = null;
		};
	});

	$effect(() => {
		if (!editor || !activeNote) {
			return;
		}
		const incoming = activeNote.content || '<p></p>';
		if (editor.getHTML() !== incoming) {
			editor.commands.setContent(incoming, { emitUpdate: false });
		}
	});
</script>

{#if activeNote}
	<div class="flex h-full flex-col">
		<Toolbar {editor} />
		<div class="flex-1 overflow-y-auto p-4 md:p-6">
			<input
				bind:this={titleInput}
				value={activeNote.title}
				oninput={updateTitle}
				placeholder="Untitled note"
				class="mb-4 w-full border-none bg-transparent px-0 text-3xl font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100"
			/>
			<div bind:this={editorElement} class="tiptap min-h-[320px] rounded-md border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950"></div>
		</div>
	</div>
{/if}
