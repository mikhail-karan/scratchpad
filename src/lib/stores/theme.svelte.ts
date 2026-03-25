import { browser } from '$app/environment';

const STORAGE_KEY = 'svelte-notes-theme';

type ThemeMode = 'dark' | 'light';

type ThemeState = {
	mode: ThemeMode;
	loaded: boolean;
};

export const themeState = $state<ThemeState>({
	mode: 'dark',
	loaded: false
});

const applyTheme = (): void => {
	if (!browser) {
		return;
	}
	document.documentElement.classList.toggle('dark', themeState.mode === 'dark');
};

const hydrate = (): void => {
	if (!browser || themeState.loaded) {
		return;
	}

	const saved = localStorage.getItem(STORAGE_KEY);
	if (saved === 'dark' || saved === 'light') {
		themeState.mode = saved;
	}

	themeState.loaded = true;
	applyTheme();
};

hydrate();

$effect(() => {
	if (!browser || !themeState.loaded) {
		return;
	}

	applyTheme();
	localStorage.setItem(STORAGE_KEY, themeState.mode);
});

export const toggleTheme = (): void => {
	themeState.mode = themeState.mode === 'dark' ? 'light' : 'dark';
};
