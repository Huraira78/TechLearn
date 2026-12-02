import { STORAGE_KEYS } from "@/lib/constants";

/** Inline script run before paint so the saved theme applies without a flash. */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  STORAGE_KEYS.theme,
)});if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){console.warn("[theme:init]",e);}})();`;
