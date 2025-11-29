//toggle light mode or dark mode button
function toggleStylesheet() {
    const stylesheet = document.getElementById('mainStylesheet');

    // Check current stylesheet and toggle to the other one
    if (stylesheet.href.includes('styles-dark.css')) {
        stylesheet.href = 'styles-light.css?v=7';
        localStorage.setItem('theme', 'light');
    } else {
        stylesheet.href = 'styles-dark.css?v=7';
        localStorage.setItem('theme', 'dark');
    }
}

// Load saved theme preference on page load (runs immediately)
(function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    const stylesheet = document.getElementById('mainStylesheet');
    
    if (savedTheme === 'light') {
        stylesheet.href = 'styles-light.css?v=7';
    }
})();

// Wait for DOM to be ready before attaching event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Toggle button
    const toggleBtn = document.getElementById('toggleBtn');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', toggleStylesheet);
    }

    // Fact button
    const factBtn = document.getElementById('factBtn');
    const fact = document.getElementById('fact');
    let count = 0;

    const factList = [
        "Empowering Victims: Speaking up against cyberbullying helps empower victims and lets them know they are not alone. By showing support and standing up against cyberbullying, we provide a sense of solidarity and encourage victims to seek help, report incidents, and take steps towards healing and recovery.",
        "Creating Awareness: Speaking up raises awareness about the prevalence and harmful effects of cyberbullying. It helps educate individuals about the different forms of cyberbullying, the impact it can have on mental health, and the importance of fostering a safe and respectful online environment. Increased awareness can lead to proactive measures and support systems to prevent and combat cyberbullying.",
        "Promoting Digital Citizenship: Speaking up against cyberbullying promotes responsible digital citizenship. It encourages individuals to think critically about their online behavior, be respectful towards others, and use the internet as a tool for positive interactions. By advocating for responsible online conduct, we contribute to a healthier and more inclusive digital community.",
        "Promoting a Positive Online Culture: Speaking up against cyberbullying sends a clear message that such behavior is unacceptable and not tolerated. By actively addressing and condemning cyberbullying, individuals can contribute to the development of a positive online culture where respect, empathy, and kindness prevail.",
        "Prevention of Escalation: When cyberbullying goes unaddressed, it can escalate and lead to offline harm, such as physical violence or self-harm. By speaking up, individuals can help prevent the situation from worsening and intervene to protect the well-being and safety of those targeted.",
        "Protection of Mental Health: Cyberbullying has been linked to severe mental health issues such as depression, anxiety, and even suicidal ideation. Speaking up against cyberbullying helps create a supportive environment that can alleviate the negative impact on victims' mental health and well-being."
    ];

    function displayFact() {
        if (fact) {
            fact.innerHTML = factList[count];
            count++;
            if (count === factList.length) {
                count = 0;
            }
        }
    }

    if (factBtn) {
        factBtn.addEventListener('click', displayFact);
    }
});
