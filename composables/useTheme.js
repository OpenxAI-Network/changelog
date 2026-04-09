export function useTheme() {
  const route = useRoute();
  const isDark = ref(false);

  function applyTheme(dark) {
    isDark.value = dark;
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("changelog-theme", dark ? "dark" : "light");
  }

  function toggleTheme() {
    applyTheme(!isDark.value);
  }

  onMounted(() => {
    if (route.query.theme) {
      localStorage.setItem("changelog-theme", route.query.theme);
    }
    const theme = localStorage.getItem("changelog-theme");
    applyTheme(theme === "dark");
  });

  return { isDark, toggleTheme };
}
