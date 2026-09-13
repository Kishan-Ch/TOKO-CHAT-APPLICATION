export function formatChatTime(timeStamp: string): string {
    const date = new Date(timeStamp);
    const now = new Date();

    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const messageMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    const dayDifference = Math.floor((todayMidnight.getTime() - messageMidnight.getTime()) / (1000 * 60 * 60 * 24));

    const timeStr = date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });

    if (dayDifference === 0) {
        return timeStr;                //2:45 PM
    } else if (dayDifference === 1) {
        return `Yesterday ${timeStr}`; // Yesterday 2:45 PM
    } else if (dayDifference > 1 && dayDifference <= 6) {
        const weekdayStr = date.toLocaleDateString([], { weekday: 'short' }); // Last 2-6 days (Mon, Tue
        return `${weekdayStr} ${timeStr}`;
    } else {
        const dateStr = date.toLocaleDateString();
        return `${dateStr} ${timeStr}`;          // 22/06/2025  2:45 PM
    }
}