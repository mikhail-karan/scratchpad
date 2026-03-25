<script lang="ts">
	import type { Editor } from '@tiptap/core';

	let { editor = null } = $props<{ editor: Editor | null }>();

	type Action = {
		label: string;
		active: () => boolean;
		run: () => void;
	};

	const setLink = (): void => {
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

	const actions: Action[] = [
		{
			label: 'B',
			active: () => editor?.isActive('bold') ?? false,
			run: () => editor?.chain().focus().toggleBold().run()
		},
		{
			label: 'I',
			active: () => editor?.isActive('italic') ?? false,
			run: () => editor?.chain().focus().toggleItalic().run()
		},
		{
			label: 'S',
			active: () => editor?.isActive('strike') ?? false,
			run: () => editor?.chain().focus().toggleStrike().run()
		},
		{
			label: '</>',
			active: () => editor?.isActive('code') ?? false,
			run: () => editor?.chain().focus().toggleCode().run()
		},
		{
			label: 'H1',
			active: () => editor?.isActive('heading', { level: 1 }) ?? false,
			run: () => editor?.chain().focus().toggleHeading({ level: 1 }).run()
		},
		{
			label: 'H2',
			active: () => editor?.isActive('heading', { level: 2 }) ?? false,
			run: () => editor?.chain().focus().toggleHeading({ level: 2 }).run()
		},
		{
			label: 'UL',
			active: () => editor?.isActive('bulletList') ?? false,
			run: () => editor?.chain().focus().toggleBulletList().run()
		},
		{
			label: 'OL',
			active: () => editor?.isActive('orderedList') ?? false,
			run: () => editor?.chain().focus().toggleOrderedList().run()
		},
		{
			label: '"',
			active: () => editor?.isActive('blockquote') ?? false,
			run: () => editor?.chain().focus().toggleBlockquote().run()
		},
		{
			label: 'Link',
			active: () => editor?.isActive('link') ?? false,
			run: setLink
		},
		{
			label: 'HR',
			active: () => false,
			run: () => editor?.chain().focus().setHorizontalRule().run()
		}
	];
</script>

<div class="sticky top-0 z-10 flex flex-wrap gap-2 border-b border-slate-200 bg-white/95 p-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
	{#each actions as action (action.label)}
		<button
			type="button"
			onclick={action.run}
			disabled={!editor}
			class={`rounded-md border px-2.5 py-1.5 text-xs font-semibold transition disabled:opacity-40 ${
				action.active()
					? 'border-slate-500 bg-slate-900 text-white dark:border-slate-500 dark:bg-slate-100 dark:text-slate-900'
					: 'border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
			}`}
		>
			{action.label}
		</button>
	{/each}
</div>
