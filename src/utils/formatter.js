// Date Formatters
export const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
    };

    export const formatRelativeTime = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 7) return formatDate(date);
    if (days > 0) return `${days} day${days > 1 ? "s" : ""} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
    return "Just now";
    };

    // Time Formatters
    export const formatCookTime = (minutes) => {
    if (minutes < 60) return `${minutes} min`;
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hrs}h ${mins}min` : `${hrs}h`;
    };

    // Rating Formatters
    export const formatRating = (rating) => {
    if (!rating || rating === 0) return "No ratings yet";
    return Number(rating).toFixed(1);
    };

    export const formatRatingStars = (rating) => {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
    };

    // String Formatters
    export const capitalize = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
    };

    export const truncate = (str, maxLength = 100) => {
    if (!str || str.length <= maxLength) return str;
    return str.slice(0, maxLength).trimEnd() + "...";
    };

    export const slugify = (str) => {
    return str.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]/g, "");
    };

    // Number Formatters
    export const formatServings = (servings) => {
    return `${servings} serving${servings > 1 ? "s" : ""}`;
    };

    export const formatIngredientCount = (ingredients) => {
    const count = ingredients?.length || 0;
    return `${count} ingredient${count > 1 ? "s" : ""}`;
    };