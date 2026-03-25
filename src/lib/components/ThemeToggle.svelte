<script lang="ts">
	import { themeState, toggleTheme } from '$lib/stores/theme';
</script>

<button
	type="button"
	onclick={toggleTheme}
	class="inline-flex size-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:bg-slate-800"
	aria-label="Toggle theme"
>
	{#if themeState.mode === 'dark'}
		<svg viewBox="0 0 20 20" fill="currentColor" class="size-5" aria-hidden="true">
			<path
				d="M10 15.75a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5a.75.75 0 0 1 .75-.75Zm5.303-2.053 1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06a.75.75 0 1 1 1.06-1.06ZM3.637 14.757a.75.75 0 0 1 1.06-1.06l1.06 1.06a.75.75 0 0 1-1.06 1.06l-1.06-1.06Zm6.363-9.507a4.75 4.75 0 1 1 0 9.5 4.75 4.75 0 0 1 0-9.5ZM2.25 10a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5H3a.75.75 0 0 1-.75-.75Zm12.75 0a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 15 10Zm-10.24-5.82a.75.75 0 0 1 1.06 0l1.06 1.06a.75.75 0 1 1-1.06 1.06l-1.06-1.06a.75.75 0 0 1 0-1.06Zm9.424 0a.75.75 0 0 1 1.06 1.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l1.06-1.06ZM10 1.75a.75.75 0 0 1 .75.75V4a.75.75 0 0 1-1.5 0V2.5a.75.75 0 0 1 .75-.75Z"
			/>
		</svg>
	{:else}
		<svg viewBox="0 0 20 20" fill="currentColor" class="size-5" aria-hidden="true">
			<path
				d="M11.719 2.776a.75.75 0 0 1 .513.913 7 7 0 0 0 8.09 8.09.75.75 0 0 1 .4 1.344A8.5 8.5 0 1 1 10.376.903a.75.75 0 0 1 1.343.4Z"
			/>
		</svg>
	{/if}
</button>
