import ResumeJSON from "./resume.json" with { type: "json" };

const basics = ResumeJSON.basics;
const name = basics.name;
const email = basics.email;
const location = basics.location;
const profiles = basics.profiles;

const safeTime = (dateString?: string) =>
    dateString ? new Date(dateString).getTime() : Number.NEGATIVE_INFINITY;

const sortByNewestDate = <T extends Record<string, unknown>>(
    items: T[],
    dateFields: string[],
) =>
    [...items].sort((a, b) => {
        const left = Math.max(
            ...dateFields.map((field) => safeTime(a[field] as string | undefined)),
        );
        const right = Math.max(
            ...dateFields.map((field) => safeTime(b[field] as string | undefined)),
        );
        return right - left;
    });

const workChronological = sortByNewestDate(ResumeJSON.work, ["endDate", "startDate"]);
const volunteerChronological = sortByNewestDate(ResumeJSON.volunteer, [
    "endDate",
    "startDate",
]);
const educationChronological = sortByNewestDate(ResumeJSON.education, [
    "endDate",
    "startDate",
]);
const projectsChronological = sortByNewestDate(ResumeJSON.projects, ["endDate", "startDate"]);
const awardsChronological = sortByNewestDate(ResumeJSON.awards, ["date"]);
const publicationsChronological = sortByNewestDate(ResumeJSON.publications, ["releaseDate"]);

export {
    ResumeJSON,
    awardsChronological,
    basics,
    educationChronological,
    email,
    location,
    name,
    profiles,
    projectsChronological,
    publicationsChronological,
    volunteerChronological,
    workChronological,
};