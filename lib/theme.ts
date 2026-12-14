export type Theme = "dark" | "light"

export const DEFAULT_THEME: Theme = "dark"

export const THEME_COLORS: Record<Theme, string> = { dark: "#0b0b0b", light: "#faf8f3" }

/** Runs before first paint (inlined in <head>) to restore the saved theme and language. */
export const PREFERENCES_SCRIPT = `(function(){try{var r=document.documentElement;var t=localStorage.getItem("theme");var d=t?t==="dark":${DEFAULT_THEME === "dark"};r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";if(!t)localStorage.setItem("theme",d?"dark":"light");var l=localStorage.getItem("lang");if(l==="en"||l==="am")r.lang=l;else localStorage.setItem("lang",r.lang);}catch(e){}})();`
