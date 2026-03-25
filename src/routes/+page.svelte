<script lang="ts">
	import NoteEditor from '$lib/components/NoteEditor.svelte';
	import { notesState } from '$lib/stores/notes';
</script>

{#if notesState.notes.length > 0}
	<NoteEditor />
{:else}
	<div class="flex h-full items-center justify-center p-8">
		<div class="max-w-md rounded-lg border border-dashed border-slate-300 bg-white/70 p-6 text-center dark:border-slate-700 dark:bg-slate-900/40">
			<h2 class="text-xl font-semibold">No notes yet</h2>
			<p class="mt-2 text-sm text-slate-600 dark:text-slate-300">
				Create your first note from the sidebar to start writing.
			</p>
		</div>
	</div>
{/if}
