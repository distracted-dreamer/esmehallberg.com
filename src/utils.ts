const prettyDate = (date?: string) =>
    date
        ? new Date(date).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
        })
        : "Present";

const period = (startDate?: string, endDate?: string) =>
    `${prettyDate(startDate)} - ${prettyDate(endDate)}`;


export { period, prettyDate };