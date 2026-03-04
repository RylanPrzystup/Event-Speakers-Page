//create array full of each speaker info

let speakers = [
    {
        name: "Dr. Sarah Chen",
        titleCompany: "Chief AI Researcher, TechVision Labs",
        bio: "Dr. Chen is a leading expert in machine learning with over 15 years of experience. She has published more than 50 papers on neural networks and AI ethics.",
        topic: "The Future of Ethical AI Development",
        expertise: "Machine Learning & AI Ethics",
        website: "sarahchen.tech",
        twitter: "@sarahchen_ai",
        linkedIn: "linkedin.com/in/sarahchen",
        image: "images/women1.png"
    },
    {
        name: "Marcus Rodriguez",
        titleCompany: "Founder & CEO, GreenTech Innovations",
        bio: "Marcus is a serial entrepreneur passionate about sustainable technology. He has founded three successful startups focused on clean energy solutions.",
        topic: "Building Sustainable Startups in a Digital Age",
        expertise: "Entrepreneurship & Sustainability",
        website: "greentech-innovations.com",
        twitter: "@marcusrod",
        linkedIn: "linkedin.com/in/marcusrodriguez",
        image: "images/man.png"
    },
    {
        name: "Dr. Amara Okafor",
        titleCompany: "Director of Cybersecurity, SecureNet Solutions",
        bio: "Dr. Okafor specializes in cybersecurity and threat intelligence. She advises governments and Fortune 500 companies on digital security strategies.",
        topic: "Protecting Your Digital Assets: Modern Cybersecurity Strategies",
        expertise: "Cybersecurity & Threat Intelligence",
        website: "amaraokafor.com",
        twitter: "@amara_security",
        linkedIn: "linkedin.com/in/amaraokafor",
        image: "images/women2.png"
    },
    {
        name: "James Patterson",
        titleCompany: "Head of Product Design, DesignFirst Studio",
        bio: "James has led design teams at major tech companies for over a decade. His work has won multiple design awards and shaped user experiences for millions.",
        topic: "Human-Centered Design in the Age of AI",
        expertise: "UX Design & Product Strategy",
        website: "jpatterson-design.com",
        twitter: "@jpatterson_ux",
        linkedIn: "linkedin.com/in/jamespatterson",
        image: "images/jamespatterson.png"
    },
    {
        name: "Dr. Priya Sharma",
        titleCompany: "VP of Data Science, Analytics Corp",
        bio: "Dr. Sharma leads data science initiatives that drive business transformation. She's known for making complex data accessible and actionable.",
        topic: "Data-Driven Decision Making: From Insights to Impact",
        expertise: "Data Science & Business Analytics",
        website: "priyasharma-analytics.com",
        twitter: "@priya_data",
        linkedIn: "linkedin.com/in/priyasharma",
        image: "images/women3.png"
    },
    {
        name: "Alex Thompson",
        titleCompany: "Blockchain Architect, CryptoChain Technologies",
        bio: "Alex is a pioneer in blockchain technology and decentralized systems. He's contributed to several major blockchain protocols and advises on Web3 strategies.",
        topic: "Blockchain Beyond Cryptocurrency: Real-World Applications",
        expertise: "Blockchain & Web3",
        website: "alexthompson.io",
        twitter: "@alexthompson_bc",
        linkedIn: "linkedin.com/in/alexthompson",
        image: "images/man2.png"
    },
    {
        name: "Lisa Wang",
        titleCompany: "Chief Marketing Officer, BrandSpark Agency",
        bio: "Lisa has revolutionized digital marketing strategies for global brands. Her campaigns have generated billions in revenue and won numerous industry awards.",
        topic: "Marketing in 2026: Authenticity Meets Automation",
        expertise: "Digital Marketing & Brand Strategy",
        website: "lisawang.co",
        twitter: "@lisawang_mktg",
        linkedIn: "linkedin.com/in/lisawang",
        image: "images/women4.png"
    },
    {
        name: "Dr. Michael Foster",
        titleCompany: "Quantum Computing Researcher, Quantum Dynamics Institute",
        bio: "Dr. Foster is at the forefront of quantum computing research. His work on quantum algorithms has potential applications in cryptography and optimization.",
        topic: "Quantum Computing: The Next Computing Revolution",
        expertise: "Quantum Computing & Physics",
        website: "michaelfoster-quantum.edu",
        twitter: "@mfoster_quantum",
        linkedIn: "linkedin.com/in/michaelfoster",
        image: "images/man4.png"
    }
];

/* console.log(speakers) */

displayCards()

function displayCards(){
    const speakerBox = document.getElementById('speakerBox');
    let html = '';

    for(let i=0; i<speakers.length; i++){
        const speaker = speakers[i];

        html+=`
        <div class="product-card">
            <img src="${speaker.image}" alt="${speaker.name}" class="speaker-image" />

            <div class="speaker-name">${speaker.name}</div>

            <div class="title-company">${speaker.titleCompany}</div>

            <div class="speaker-biography">${speaker.bio}</div>

            <div class="speaker-topic">${speaker.topic}</div>

            <div class="speaker-expertise">${speaker.expertise}</div>

            <div class="speakerCard-footer">
                <div class="website">${speaker.website}</div>
                <div class="twitter">${speaker.twitter}</div>
                <div class="linkedin">${speaker.linkedIn}</div>
            </div>
        </div>
    `
    
}
    speakerBox.innerHTML=html;

}