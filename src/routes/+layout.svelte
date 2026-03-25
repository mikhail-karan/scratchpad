<script lang="ts">
	import '../app.css';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import { createNote, deleteNote, getActiveNote } from '$lib/stores/notes';
	import { onMount } from 'svelte';

	let { children } = $props();
	let mobileSidebarOpen = $state(false);

	const closeMobileSidebar = (): void => {
		mobileSidebarOpen = false;
	};

	const handleCreateNote = (): void => {
		createNote();
		window.dispatchEvent(new CustomEvent('notes:focus-title'));
	};

	const handleDeleteActiveNote = (): void => {
		const active = getActiveNote();
		if (!active) {
			return;
		}
		if (!confirm(`Delete \"${active.title || 'Untitled note'}\"?`)) {
			return;
		}
		deleteNote(active.id);
	};

	onMount(() => {
		const onKeyDown = (event: KeyboardEvent): void => {
			if (!event.metaKey && !event.ctrlKey) {
				return;
			}

			const key = event.key.toLowerCase();
			if (key === 'n') {
				event.preventDefault();
				handleCreateNote();
				return;
			}

			if (key === 'backspace') {
				event.preventDefault();
				handleDeleteActiveNote();
				return;
			}

			if (key === 'k') {
				event.preventDefault();
				window.dispatchEvent(new CustomEvent('notes:set-link'));
			}
		};

		window.addEventListener('keydown', onKeyDown);
		return () => window.removeEventListener('keydown', onKeyDown);
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.png" />
</svelte:head>

<div class="flex h-dvh bg-slate-50 text-slate-900 dark:bg-[#0d1117] dark:text-slate-100">
	<Sidebar mobileOpen={mobileSidebarOpen} onCloseMobile={closeMobileSidebar} />

	<div class="flex min-w-0 flex-1 flex-col">
		<header class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 md:hidden">
			<button
				type="button"
				onclick={() => (mobileSidebarOpen = !mobileSidebarOpen)}
				class="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200"
			>
				Menu
			</button>
			<p class="text-sm font-medium">Svelte Notes</p>
		</header>

		<main class="min-h-0 flex-1">{@render children()}</main>
	</div>
</div>
