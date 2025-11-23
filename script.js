
const helpLinks = [
    
    // Change your links here
    {
        title: "Twitter/X",
        subtitle: "Follow me on X",
        url: "https://x.com/thisissahaj",
        iconImg: "https://img.icons8.com/ios-filled/50/twitterx--v1.png",
    },
    {
        title: "LinkedIn",
        subtitle: "Connect me on linkedin",
        url: "https://www.linkedin.com/in/this-is-sahaj-jain/",
        iconImg: "https://img.icons8.com/color/48/linkedin.png",
    },
    {
        title: "GitHub",
        subtitle: "View my github",
        url: "https://github.com/ThisIsSahaj",
        iconImg: "https://img.icons8.com/3d-fluency/94/github.png",
    },
    {
        title: "Projects",
        subtitle: "View my projects",
        url: "https://bento.me/thisissahaj",
        iconImg: "https://img.icons8.com/color/48/folder-invoices--v1.png",
    },
    {
        title: "Email",
        subtitle: "Get solutions beamed to your inbox",
        url: "mailto:thisissahajjain@gmail.com",
        iconImg: "https://img.icons8.com/color/48/new-post.png",
    },
    {
        title: "The Cyborgs",
        subtitle: "Know more about my community",
        url: "https://bento.me/thecyborgs",
        iconImg: "/images/theCyborgsLogo.png",
    },
];

const container = document.getElementById('links-list');

helpLinks.forEach(link => {
    const a = document.createElement('a');
    a.href = link.url;
    a.className = "group block target-blank";
    a.target = "_blank";

    a.innerHTML = `
                <div class="flex items-center bg-white border border-gray-100 rounded-2xl p-4 shadow-sm group-hover:shadow-md group-hover:scale-[1.02] transition-all duration-300 cursor-pointer">
                    
                    <div class="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 mr-4">
                        <img src="${link.iconImg}" alt="${link.title}" class="w-10 h-10 object-contain">
                    </div>
                  
                    <div class="flex-1">
                        <h3 class="text-gray-800 font-bold text-lg">${link.title}</h3>
                        <p class="text-gray-400 text-sm font-medium">${link.subtitle}</p>
                    </div>

                    <div class="text-gray-300 group-hover:text-blue-500 transition-colors">
                       <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
                    </div>
                </div>
            `;

    container.appendChild(a);
});
