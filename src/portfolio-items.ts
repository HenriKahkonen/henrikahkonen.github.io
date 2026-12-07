// English-only version of portfolio page content in henkimaailma.net/portfolio

export interface Timeframe {
    year: number;
    month?: number;
    endYear?: number;
    endMonth?: number;
    approximate?: boolean;  // True if not sure about exact dates
}

export interface PortfolioLink {
    name: string;
    url: string;
}

export interface PortfolioProject {
    title: string;
    timeframe: Timeframe;
    descriptors: string[];
    tools: string[];
    links?: PortfolioLink[];
}

export interface PortfolioField {
    fieldname: string;
    projects: PortfolioProject[];
}

export interface PortfolioPageContent {
    intro: string;
    links_text: string;
    fields: PortfolioField[];
}

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

function formatPoint(year: number, month?: number): string {
    if (month === undefined) return `${year}`;
    return `${monthNames[month - 1]} ${year}`;
}

export function formatTimeframe(tf: Timeframe): string {
    if (tf.endYear !== undefined) {
        const start = formatPoint(tf.year, tf.month);
        const end = formatPoint(tf.endYear, tf.endMonth);
        return `${start} \u2013 ${end}`;
    }
    const point = formatPoint(tf.year, tf.month);
    if (tf.approximate) {
        return `Around ${point}`;
    }
    return point;
}

export const static_content: PortfolioPageContent = {
    intro: "On this page you can find some of my projects in different fields.",
    links_text: "Links:",
    fields: [
        {
            fieldname: "Computer science and programming",
            projects: [
                // Henkimaailma 2.0
                {
                    title: "Personal webpage 2.0",
                    timeframe: { year: 2026, month: 8 },
                    links: [
                        {
                            name: "Deployed site",
                            url: "https://henkimaailma.net"
                        },
                        {
                            name: "GitHub: Frontend",
                            url: "https://github.com/HenriKahkonen/henkimaailma-ts",
                        },
                        {
                            name: "GitHub: Backend",
                            url: "https://github.com/HenriKahkonen/henkimaailma-django-be",
                        },
                    ],
                    descriptors: [
                        "A Typescript rewrite of my old homepage",
                        "The old site was cumbersome to update; as my first larger Javascript project the code had eventually spaghetti-fied. I wanted to recreate the site with a more modern stack.",
                        "A minority of the content is hardcoded to the frontend, all other site content is fetched from the backend API",
                        "Site data is saved to a PostgreSQL database that can be interacted with via the backend implemented with Django.",
                    ],
                    tools: [
                        "Typescript, React, Vite, Docker, Python, Django, PostgreSQL",
                        "Hosting: Google Cloud, Netlify",
                        "AI tools: Claude (Browser)",
                    ],
                },
                // 2) Discogs mirror
                {
                    title: "Discogs music metadata mirror",
                    timeframe: { year: 2026, month: 6 },
                    links: [
                        {
                            name: "GitHub",
                            url: "https://github.com/HenriKahkonen/Discogs-Metadata-Mirror"
                        },
                    ],
                    descriptors: [
                        "A tool adopted from tools I developed for Singa. The tool allows for local searching of all of the music metadata hosted in the music collecting service Discogs.",
                        "As the tool is derived from tools I developed at Singa, the open-source tool is released with permission from Singa",
                        "Tool downloads the monthly published Discogs data dump and parses it into a local PostgreSQL database",
                    ],
                    tools: [
                        "Python, Docker, PostgreSQL",
                    ],
                },
                // 3) ffmpeg converter
                {
                    title: "Music library ffmpeg converter",
                    timeframe: { year: 2026, month: 5 },
                    descriptors: [
                        "Python program that non-destructively converts all of the music files in the input music library folder to a smaller filesize and to an .mp3 -container",
                        "Converter should in theory work in both ways, but I haven't developed or checked the functionality since I only needed a one-time conversion of all my files into .mp3",
                    ],
                    links: [
                        {
                            name: "GitHub",
                            url: "https://github.com/HenriKahkonen/music-library-ffmpeg-convert"
                        },
                    ],
                    tools: [
                        "Python",
                    ],
                },
                // 4) Singa tools
                {
                    title: "Developed music metadata tools for Singa",
                    timeframe: { year: 2025, month: 11, endYear: 2026, endMonth: 5 },
                    descriptors: [
                        "I worked at the Finnish karaoke company Singa as a trainee in a Cloud & DevOps F.E.C. program",
                        "I developed tools to automatically search and import music metadata into Singa's internal system",
                    ],
                    tools: [
                        "Python, REST-API:s, SQLite",
                        "AI tools: Codex, Claude, ChatGPT",
                    ],
                },
                // 5) Gameplay footage reporter
                {
                    title: "Gameplay footage reporter",
                    timeframe: { year: 2025, month: 10, endYear: 2026, endMonth: 11 },
                    links: [
                        {
                            name: "GitHub",
                            url: "https://github.com/HenriKahkonen/GameplayFootageReporter"
                        },
                    ],
                    descriptors: [
                        "Python-program that investigates gameplay video footage on my hard drive and generates a data report on the video files",
                        "I produce as a hobby video game reviews into YouTube, and end up amassing massive amounts of gameplay footage from various games",
                        "The data report helps identify which games' footage takes an unproportionate amount of disk space and tells how many video clips exist of each game, how long the clips are on average and how much storage the clips require in proportion to video clip length",
                        "Report helps cut down unnecessary material while still retaining material to use if I want to refer to any game in the future. File size to video length ratio helps identify footage that can be re-encoded to fit in a smaller file size without losing video quality (modern games need more storage space than NES games)",
                        "Rewritten in 2026 to support SQLite and an Obsidian notes database where additional metadata about the games can be written.",
                    ],
                    tools: [
                        "Python",
                        "AI tools: Claude (browser)",
                    ],
                },
                // 6) 3D conveyor belts in GZDoom
                {
                    title: "3D Conveyor belts in GZDoom",
                    timeframe: { year: 2025, month: 2 },
                    descriptors: [
                        "Another game programming exercise",
                        "The GZDoom source port for Doom doesn't support 3D platforms that move textures and objects on top of them; I developed a workaround that allows mapmakers to achieve that effect",
                        "The script checks the player or other objects position in the map relative to the starting and ending coordinates of the platform acting as the conveyor belt and moves actors on the platform as long as they are still positioned somewhere on said platform",
                        "Due to engine limitations, the exact shape and orientation of the platform needs to be deduced using trigonometry",
                    ],
                    links: [
                        {
                            name: "GitHub (.wad file and readme)",
                            url: "https://github.com/HenriKahkonen/GZDoom3DConveyorBelts"
                        },
                        {
                            name: "Video demo",
                            url: "https://www.youtube.com/watch?v=efWAZJVvzSc"
                        },
                    ],
                    tools: [
                        "GZdoom, Zscript",
                    ],
                },
                // 7) Fantasy map generator
                {
                    title: "Fantasy map generator",
                    timeframe: { year: 2023, approximate: true },
                    descriptors: [
                        "Python program, that generates geographically plausible fantasy worlds in a hex grid. To be used as inspiration in tabletop RPG games or as a sketch of how one would approach procedurally generating maps",
                        "Generated maps are editable with the tilemap editing software Tiled",
                        "Semi-abandoned project in its infancy. I should reboot it now that I know Python a little better",
                    ],
                    links: [
                        {
                            name: "GitHub",
                            url: "https://github.com/HenriKahkonen/tiled_mapgenerator",
                        }
                    ],
                    tools: [
                        "Python",
                        "Adobe Photoshop (graphics editing)",
                    ],
                },
                // 8) Jives bot
                {
                    title: "Music review service bot Jives",
                    timeframe: { year: 2023, approximate: true },
                    links: [
                        {
                            name: "GitHub",
                            url: "https://github.com/HenriKahkonen/jives-bot",
                        },
                        {
                            name: "Wayback Machine: results page",
                            url: "https://web.archive.org/web/20250423233526/http://henkimaailma.net/levyraati",
                        }
                    ],
                    descriptors: [
                        "A bot that coexists with the first version of my homepage. You can interact with the bot in my Discord server",
                        "The Bot can be sent link to albums in Spotify, and it will create threads about the albums in the Discord server and adds the albums' data to the service's database",
                        "Album metadata is fetched from Spotify's API",
                        "In the album thread in Discord one can give out review scores to the album using bot commands",
                        "Aggregate review scores were displayed in my old website",
                    ],
                    tools: [
                        "Javascript, Node.js, REST API:s",
                        "Database: MongoDB",
                        "Hosting: fly.io",
                    ],
                },
                // 9) Henkimaailma v1
                {
                    title: "Personal homepage, first iteration",
                    timeframe: { year: 2023, approximate: true },
                    descriptors: [
                        "First iteration of my personal homepage",
                        "Basically a platform to try out Javascript and React in the wild, after tinkering with the concepts in university programming courses",
                        "Dirt cheap infrastructure and hosting solutions",
                        "A Node.js backend that hosted some light backend functions and the music review service bot Jives",
                        "Review scores synced to display on my homepage]",
                    ],
                    links: [
                        {
                            name: "Github",
                            url: "https://github.com/HenriKahkonen/henkimaailma"
                        },
                        {
                            name: "Wayback machine: old archive copy of site",
                            url: "https://web.archive.org/web/20250423233526/http://henkimaailma.net"
                        },
                    ],
                    tools: [
                        "Javascript, React, Node.js",
                        "Hosting: Netlify, fly.io",
                    ],
                },
                // 10) Text-based gladiator game
                {
                    title: "Text-based gladiator game",
                    timeframe: { year: 2019, approximate: true },
                    links: [
                        {
                            name: "GitHub",
                            url: "https://github.com/HenriKahkonen/Gladiaattoripeli",
                        }
                    ],
                    descriptors: [
                        "A 2-man team short demo game",
                        "Text based UI and gameplay where you train a gladiator, buy equipment and try to survive as many rounds as possible",
                        "University Java course coursework",
                    ],
                    tools: [
                        "Java, Git",
                    ],
                },
                // 11) Doom modding
                {
                    title: "Doom modding",
                    timeframe: { year: 2011, approximate: true },
                    descriptors: [
                        "Scripts for various scenes in some custom Doom maps",
                        "Scripts e.g. checked player's location in game and activated various things based on game state",
                    ],
                    tools: [
                        "Zdoom, ZScript",
                    ],
                },
            ],
        },
    ],
};
