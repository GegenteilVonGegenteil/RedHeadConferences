
export function useAnnouncer() {
    const announcement = useState<string>(
        'accessibility-announcement',
        () => ''
    );

    const announce = (message: string): void => {
        announcement.value = message;
    };

    const clearAnnouncement = (): void => {
        announcement.value = '';
    };

    return {
        announcement,
        announce,
        clearAnnouncement
    };
}
