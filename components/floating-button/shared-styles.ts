// Shared button styles for floating action buttons
export const floatingButtonStyles = {
    container: "transition-all duration-300",
    button: "flex items-center justify-center gap-3 w-[160px] px-6 py-3 rounded-full shadow-2xl transition-all hover:scale-105 cursor-pointer",
    icon: "w-5 h-5 flex-shrink-0 text-white",
    text: "text-white font-medium text-sm whitespace-nowrap"
}

export const getVisibilityClass = (isVisible: boolean) =>
    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
