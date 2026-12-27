const projects = [
    {
        title: {sv: "My IPTV", en: "My IPTV"},
        image: "project-images/my-iptv.webp",
        imageAlt: {sv: "Kanallistan i My IPTV", en: "The channel list in My IPTV"},
        imageCaption: {
            sv: "Valda kanaler i webbappen, redo att sparas till spellistan",
            en: "Selected channels in the web app, ready to be saved to the playlist",
        },
        description: {
            sv: "En webbapp där jag väljer tv-kanaler från mobilen och får dem i min mediaserver några minuter senare. Appen sparar valet via GitHubs API, en GitHub Action bygger spellistan och servern uppdaterar Jellyfin automatiskt. Helt utan backend, och andra kan använda den med sin egen lista",
            en: "A web app where I pick TV channels on my phone and get them on my media server minutes later. The app saves the selection through the GitHub API, a GitHub Action builds the playlist and the server updates Jellyfin automatically. There is no backend, and anyone can use it with their own list",
        },
        tags: ["React", "Python", "GitHub Actions", "Jellyfin"],
        link: "https://github.com/albinkarlsson1999/my-iptv-web",
    },
    {
        title: {sv: "Homelab", en: "Homelab"},
        image: "project-images/homepage-dashboard.webp",
        imageAlt: {sv: "Homepage-dashboarden för min homelab", en: "The Homepage dashboard for my homelab"},
        imageCaption: {
            sv: "Homepage-dashboarden med serverns resurser och alla tjänster som körs i Docker, sorterade efter användning",
            en: "The Homepage dashboard showing server resources and all services running in Docker, grouped by purpose",
        },
        description: {
            sv: "Min egen server med Proxmox som driver mitt smarta hem, media och nätverk. Tjänsterna är uppdelade på virtuella maskiner och containrar, körs i Docker och driftsätts med GitOps: jag pushar till Git och Portainer rullar ut ändringen. Fjärråtkomst sker via Cloudflare Tunnel utan öppna portar, och inga hemligheter hamnar i Git",
            en: "My own Proxmox server running my smart home, media and network. Services are split across virtual machines and containers, run in Docker and are deployed with GitOps: I push to Git and Portainer rolls out the change. Remote access goes through Cloudflare Tunnel with no open ports, and no secrets end up in Git",
        },
        tags: ["Proxmox", "Docker", "Linux", "GitOps", "Cloudflare", "Home Assistant"],
        link: "https://github.com/albinkarlsson1999/homelab",
    },
    {
        title: {sv: "Ombyggd 3D-skrivare", en: "Modified 3D printer"},
        image: "project-images/ender5-dashboard.webp",
        imageAlt: {sv: "Skärmdump från Home Assistant som visar data från printern", en: "Screenshot from Home Assistant showing printer data"},
        imageCaption: {
            sv: "Skrivarens dashboard i Home Assistant med temperaturer och utskriftsstatus",
            en: "The printers dashboard in Home Assistant with temperatures and print status",
        },
        description: {
            sv: "En kraftigt ombyggd Ender 5 Pro med Klipper-firmware. Jag har bytt moderkort, extruder, och hotend, kalibrerat den själv och kopplat den till Home Assistant via Moonraker för att kunna övervaka utskrifter på distans",
            en: "A heavily modified Ender 5 Pro running Klipper firmware. I have replaced the mainboard, extruder and hotend, tuned it myself and connected it to Home Assistant via Moonraker to monitor prints remotely.",
        },
        tags: ["Klipper", "Hardware", "Home Assistant"],
        link: null,
    },
];

export default projects;