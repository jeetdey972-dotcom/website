// Sample data for demonstration
const SAMPLE_DATA = {
    hashtags: {
        trending: [
            "#instagram", "#viral", "#trending", "#instagood", 
            "#love", "#fashion", "#photography", "#art",
            "#photooftheday", "#beautiful", "#happy", "#cute"
        ],
        niche: [
            "#digitalmarketing", "#socialmediamarketing", "#contentcreator",
            "#entrepreneur", "#smallbusiness", "#branding",
            "#graphicdesign", "#webdesign", "#seo", "#marketingtips"
        ]
    },
    captions: [
        "Just posted something special! 🎉 What do you think? Drop a comment below! 👇\n\n#newpost #contentcreator",
        "Ever wondered what goes behind creating amazing content? Here's a glimpse! 🤔\n\nShare your thoughts! 💭",
        "This one took me forever to create! Hope you love it as much as I do. ❤️\n\nTag someone who needs to see this! 👥"
    ],
    optimalTimes: [
        "Weekdays 9-11 AM",
        "Weekdays 5-7 PM",
        "Saturday 10 AM - 12 PM",
        "Sunday 2-4 PM"
    ],
    viralIdeas: [
        "Create a 'Day in the Life' reel showing your creative process",
        "Make a tutorial on your most requested skill",
        "Share 3 secrets about your industry that nobody talks about",
        "Create a 'Before & After' transformation post",
        "Make a relatable meme about your niche"
    ],
    reelHooks: [
        "Stop scrolling! This will change everything...",
        "I wish I knew this earlier...",
        "The secret nobody tells you about...",
        "3 seconds from now, you'll thank me...",
        "Never do this on Instagram..."
    ]
};

// DOM Elements
const analyzeBtn = document.getElementById('analyzeBtn');
const instagramUrl = document.getElementById('instagramUrl');
const postStatus = document.getElementById('postStatus');
const postType = document.getElementById('postType');
const estimatedReach = document.getElementById('estimatedReach');
const engagementScore = document.getElementById('engagementScore');
const optimalTime = document.getElementById('optimalTime');
const hashtagContainer = document.getElementById('hashtagContainer');
const captionBox = document.getElementById('captionBox');
const shareBox = document.getElementById('shareBox');
const strategySteps = document.getElementById('strategySteps');
const viralIdeasContainer = document.getElementById('viralIdeas');

// Event Listeners
analyzeBtn.addEventListener('click', analyzePost);

// Initialize with sample data
document.addEventListener('DOMContentLoaded', () => {
    // Pre-fill with sample URL for demo
    instagramUrl.value = "https://instagram.com/p/CxamplePost123";
    generateSampleData();
});

// Main Analysis Function
async function analyzePost() {
    const url = instagramUrl.value.trim();
    
    if (!url) {
        alert("Please enter an Instagram URL");
        return;
    }
    
    // Show loading state
    analyzeBtn.innerHTML = '<span class="loading"></span> Analyzing...';
    analyzeBtn.disabled = true;
    postStatus.textContent = "Analyzing...";
    postStatus.style.background = "linear-gradient(135deg, #ff9800 0%, #ff5722 100%)";
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
        // Detect post type from URL
        let detectedType = "Post";
        if (url.includes("/reel/") || url.includes("/reels/")) {
            detectedType = "Reel";
        } else if (url.includes("/p/")) {
            detectedType = "Post";
        } else if (url.includes("/tv/")) {
            detectedType = "IGTV";
        }
        
        // Update UI with analysis
        updateAnalysis(detectedType);
        
        // Generate recommendations
        generateHashtags();
        generateCaption();
        generateShareText('facebook');
        
        // Show success state
        postStatus.textContent = "Analysis Complete";
        postStatus.style.background = "var(--gradient)";
        
        // Trigger growth strategy
        generateStrategy();
        
    } catch (error) {
        console.error