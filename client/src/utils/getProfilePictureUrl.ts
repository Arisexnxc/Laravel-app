const API_ORIGIN = "http://127.0.0.1:8000"

export const getProfilePictureUrl = (path?: string | null): string | null => {
    if (!path) {
        return null
    }

    if (path.startsWith("http://") || path.startsWith("https://")) {
        return path
    }

    const normalizedPath = path
        .replace(/^\//, "")
        .replace(/^public\//, "")

    if (!normalizedPath.includes("/")) {
        return `${API_ORIGIN}/storage/profile_pictures/${normalizedPath}`
    }

    return `${API_ORIGIN}/storage/${normalizedPath}`
}
