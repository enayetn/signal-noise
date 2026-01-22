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
        topic: "ICE Launches 'Operation Metro Surge' in Minneapolis-St. Paul",
        sourceUrl: "https://www.pbs.org/newshour/politics/2000-federal-agents-sent-to-minneapolis-area-to-carry-out-largest-immigration-operation-ever-ice-says",
        sourceTitle: "PBS: 2,000 Federal Agents Sent to Minneapolis",
        claims: [
            {
                text: "ICE described Operation Metro Surge as the 'largest immigration operation ever' carried out by the agency.",
                type: "true",
                source: "ICE Acting Director Todd Lyons called it the agency's 'largest immigration operation ever.'",
                explanation: "This is a direct quote from ICE's Acting Director."
            },
            {
                text: "The Department of Homeland Security deployed approximately 2,000 federal agents to Minneapolis-St. Paul.",
                type: "true",
                source: "A person briefed on the operation told The Associated Press the Department of Homeland Security plans to dispatch as many as 2,000 officers to the Minneapolis-St. Paul area.",
                explanation: "Multiple sources confirm approximately 2,000 agents were deployed."
            },
            {
                text: "Minnesota was targeted because it has one of the largest undocumented immigrant populations in the country.",
                type: "false",
                source: "The Trump administration chose to bring its most intense anti-immigrant operations to Minnesota despite more than half of U.S. states having larger undocumented populations.",
                explanation: "Over half of US states actually have larger undocumented populations than Minnesota."
            },
            {
                text: "The DOJ is investigating Minnesota officials for obstruction after the state sued DHS over the raids.",
                type: "true",
                source: "The Department of Justice served grand jury subpoenas to Gov. Tim Walz's office, Attorney General Keith Ellison's office, and Minneapolis Mayor Jacob Frey's office. AG Ellison called it 'highly irregular' timing, given the state filed a January 12 lawsuit against DHS.",
                explanation: "The DOJ investigation followed Minnesota's lawsuit against DHS."
            },
            {
                text: "All 2,000 agents deployed were from ICE's Enforcement and Removal Operations division.",
                type: "misleading",
                source: "Roughly 75% came from ICE's Enforcement and Removal Operations. The force also included agents from Homeland Security Investigations, U.S. Customs and Border Protection, and specialized tactical units.",
                explanation: "Only about 75% were from ICE ERO—the rest came from other agencies."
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
    // Force ICE story (index 1) for testing - remove this line later
    const gameIndex = 1; // dayOfYear % gameData.length;
    return {
        ...gameData[gameIndex],
        gameNumber: dayOfYear
    };
}
