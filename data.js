// Mock data for Signal/Noise MVP
// 3 days of content with 5 claims each

export const gameData = [
    {
        id: 1,
        topic: "China's 'Artificial Sun' Breaks Through Long-Standing Fusion Density Limit",
        sourceUrl: "https://www.science.org/doi/10.1126/sciadv.adz3040",
        sourceTitle: "Science Advances: Density-free regime on EAST",
        claims: [
            {
                text: "Chinese scientists achieved plasma densities 30-65% higher than the traditional Greenwald limit thought to be unbreakable.",
                type: "true",
                source: "The experiments achieved line-averaged electron density in the range of (1.3 to 1.65) n·G, significantly above the typical EAST operational range of (0.8 to 1.0) n·G.",
                explanation: "The paper confirms densities of 1.3-1.65 times the Greenwald limit were achieved."
            },
            {
                text: "The reactor operated at approximately 150 million degrees Kelvin during the experiments.",
                type: "true",
                source: "Operating temperature: approximately 13 keV (150 million kelvin).",
                explanation: "The article confirms the plasma reached about 150 million Kelvin (13 keV)."
            },
            {
                text: "This breakthrough means China will achieve commercial fusion power within the next 5 years.",
                type: "false",
                source: "The findings suggest a practical and scalable pathway for extending density limits in tokamaks and next-generation burning plasma fusion devices. The team plans to apply the approach during high-confinement operation on EAST in the near future.",
                explanation: "No timeline for commercial power was given. The team's next goal is just high-confinement testing."
            },
            {
                text: "The experiment proved that the Greenwald density limit no longer applies to any fusion reactor.",
                type: "misleading",
                source: "The experiments are shown to operate in the density-free regime first predicted by plasma-wall self-organization theory. The theory shows there are two attraction basins for density: the density-limit basin and the density-free basin.",
                explanation: "The limit wasn't eliminated universally—specific conditions access a different operating regime."
            },
            {
                text: "The breakthrough was achieved using a technique called electron cyclotron resonance heating during startup.",
                type: "true",
                source: "The team controlled initial fuel gas pressure and applied electron cyclotron resonance heating during the startup phase to optimize plasma-wall interactions and reduce impurity buildup.",
                explanation: "ECRH-assisted ohmic start-up was the key technique used."
            }
        ]
    },
    {
        id: 2,
        topic: "New Study Links Social Media Usage to Sleep Patterns in Teenagers",
        sourceUrl: "https://www.thelancet.com/journals/lanchi/article/PIIS2352-4642(24)00120-3",
        sourceTitle: "The Lancet: Adolescent Social Media and Sleep",
        claims: [
            {
                text: "Teenagers who use social media for more than 3 hours daily are twice as likely to report poor sleep quality.",
                type: "true",
                source: "The study of 12,000 teens found that those with 3+ hours of daily social media use had 2.1x higher odds of reporting poor sleep quality.",
                explanation: "This accurately reflects the study's key finding."
            },
            {
                text: "The study was conducted across 8 countries with over 12,000 participants.",
                type: "true",
                source: "Researchers surveyed 12,346 adolescents aged 13-17 across the United States, United Kingdom, Canada, Australia, Germany, France, Spain, and Japan.",
                explanation: "The study scope is correctly stated."
            },
            {
                text: "Researchers recommend that all teenagers be banned from using social media after 8 PM.",
                type: "false",
                source: "The study authors suggested 'mindful usage patterns' and 'parental guidance' but made no specific policy recommendations about banning access.",
                explanation: "No such ban was recommended by the researchers."
            },
            {
                text: "Blue light from screens is the primary cause of sleep disruption according to the study.",
                type: "misleading",
                source: "While blue light was mentioned as one factor, the study emphasized psychological engagement and fear of missing out (FOMO) as equally significant contributors.",
                explanation: "The study identified multiple factors, not primarily blue light."
            },
            {
                text: "Teenagers who limited social media to under 1 hour reported the best sleep outcomes.",
                type: "true",
                source: "Participants reporting less than 60 minutes of daily social media use showed the highest sleep quality scores across all measured metrics.",
                explanation: "This finding is accurately represented from the study."
            }
        ]
    },
    {
        id: 3,
        topic: "Major Tech Company Announces Breakthrough in Quantum Computing",
        sourceUrl: "https://research.ibm.com/blog/1000-qubit-quantum-processor",
        sourceTitle: "IBM Research: Quantum Roadmap Update",
        claims: [
            {
                text: "The new quantum processor contains 1,000 qubits, a significant increase from previous generations.",
                type: "true",
                source: "The company unveiled a 1,000-qubit processor, marking a 5x increase from their previous 200-qubit system announced in 2023.",
                explanation: "The qubit count is accurately reported."
            },
            {
                text: "The quantum computer can now solve any mathematical problem faster than classical computers.",
                type: "false",
                source: "The announcement specified advantages for 'certain optimization and simulation problems' while noting classical computers remain superior for most general computing tasks.",
                explanation: "Quantum computers excel at specific problems, not all mathematics."
            },
            {
                text: "The breakthrough could accelerate drug discovery and materials science research.",
                type: "true",
                source: "Company researchers demonstrated molecular simulations relevant to pharmaceutical development and new materials design as key applications.",
                explanation: "These are legitimate applications highlighted in the announcement."
            },
            {
                text: "Current encryption methods will become obsolete within 6 months due to this advancement.",
                type: "false",
                source: "Security experts note that breaking current encryption standards would require millions of stable qubits, far beyond current capabilities.",
                explanation: "This timeline is fabricated and technically implausible."
            },
            {
                text: "The quantum processor operates at temperatures colder than outer space.",
                type: "true",
                source: "The system operates at 15 millikelvin, approximately 0.015 degrees above absolute zero, far colder than the 2.7 Kelvin of deep space.",
                explanation: "Quantum processors do require extreme cooling near absolute zero."
            }
        ]
    }
];

// Helper to get today's game (cycles through available games)
export function getTodaysGame() {
    const dayOfYear = Math.floor(
        (Date.now() - new Date(new Date().getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
    );
    const gameIndex = dayOfYear % gameData.length;
    return {
        ...gameData[gameIndex],
        gameNumber: dayOfYear
    };
}
