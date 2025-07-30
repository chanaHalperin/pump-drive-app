export function watchGeolocationPermission(
    setStatus: (status: "granted" | "denied" | null) => void,
): () => void | undefined {
    let permission: PermissionStatus;

    const update = () => {
        setStatus(
            permission.state === "granted"
                ? "granted"
                : permission.state === "denied"
                  ? "denied"
                  : null,
        );
    };

    navigator.permissions
        .query({ name: "geolocation" })
        .then((perm) => {
            permission = perm;
            update();
            perm.addEventListener("change", update);
        })
        .catch(() => setStatus("denied"));

    return () => permission?.removeEventListener("change", update);
}
