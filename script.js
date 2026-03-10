document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('debate-form');
    const topicInput = document.getElementById('topic-input');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = document.getElementById('loading-spinner');
    const resultsSection = document.getElementById('results-section');
    
    // Result containers
    const summaryContent = document.getElementById('summary-content');
    const proContent = document.getElementById('pro-content');
    const conContent = document.getElementById('con-content');
    const questionsContent = document.getElementById('questions-content');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const topic = topicInput.value.trim();
        
        if (!topic) return;

        // Set loading state
        setLoadingState(true);
        resultsSection.classList.add('hidden');

        // Simulate AI processing delay (1.5s to 2.5s)
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));

        // Generate mock AI response based on topic
        const results = generateAIResponse(topic);

        // Display results
        displayResults(results);

        // Reset loading state
        setLoadingState(false);
    });

    function setLoadingState(isLoading) {
        topicInput.disabled = isLoading;
        submitBtn.disabled = isLoading;
        if (isLoading) {
            btnText.classList.add('hidden');
            spinner.classList.remove('hidden');
        } else {
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
        }
    }

    function displayResults(results) {
        // Populate Summary
        summaryContent.innerHTML = `<p>${results.summary}</p>`;

        // Populate Pros
        proContent.innerHTML = results.pros.map(pro => `<li>${pro}</li>`).join('');

        // Populate Cons
        conContent.innerHTML = results.cons.map(con => `<li>${con}</li>`).join('');

        // Populate Questions
        questionsContent.innerHTML = results.questions.map(q => `<li>${q}</li>`).join('');

        // Show results section
        resultsSection.classList.remove('hidden');
        
        // Scroll slightly delayed to ensure DOM update
        setTimeout(() => {
            resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }

    function generateAIResponse(topic) {
        // Capitalize topic for better formatting
        const formattedTopic = topic.charAt(0).toUpperCase() + topic.slice(1);
        
        return {
            summary: `The proposition regarding "${formattedTopic}" involves complex economic, social, and ethical considerations. Proponents generally highlight the potential for systemic improvements, efficiency, and progress, while opponents raise concerns about implementation challenges, unintended consequences, and structural disruption. This topic remains highly dynamic in contemporary academic and public discourse.`,
            
            pros: [
                `Implementation of ${formattedTopic.toLowerCase()} could lead to significant long-term benefits by addressing core systemic inefficiencies.`,
                `It encourages innovation and modernization, keeping pace with evolving global standards and expectations.`,
                `Advocates argue that taking a proactive stance empowers marginalized groups and promotes overall equity.`,
                `Historical precedents suggest similar initiatives have yielded positive net returns on economic or social investments.`
            ],
            
            cons: [
                `The initial associated costs and structural disruptions of ${formattedTopic.toLowerCase()} may outweigh the short-term benefits.`,
                `Critics argue that it introduces unnecessary complexities and could lead to unforeseen regulatory or ethical dilemmas.`,
                `There is significant risk of implementation failure, particularly if current infrastructure or societal readiness is inadequate.`,
                `Substantial disagreement exists regarding the actual efficacy of this approach compared to more traditional alternative solutions.`
            ],
            
            questions: [
                `What are the most significant barriers to implementing robust policies regarding ${formattedTopic.toLowerCase()}?`,
                `How might different socioeconomic groups be disproportionately affected by changes related to ${formattedTopic.toLowerCase()}?`,
                `What historical examples can we draw upon to predict the long-term outcomes of ${formattedTopic.toLowerCase()}?`
            ]
        };
    }
});
