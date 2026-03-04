// ==================== AI ETHICS QUIZ DATA ====================
// CUSTOMIZE THIS FILE: Replace placeholder questions and profiles with your content

const QUIZ_DATA = {
    // ==================== QUESTIONS ====================
    // Total: 7 questions (6 multiple-choice + 1 slider)

    questions: [
        // QUESTION 1
        {
            id: 1,
            type: "multiple-choice",
            question: "Where are you with AI in your consulting practice right now?",
            answers: [
                {
                    text: "I use it across many tasks and tell clients about it",
                    profiles: { transparent_partner: 1 }
                },
                {
                    text: "I don't use it and won't—it conflicts with my fundamental values",
                    profiles: { principled_abstainer: 1 }
                },
                {
                    text: "I use it selectively—mostly for background work, not core deliverables",
                    profiles: { craftsmanship_guardian: 1 }
                },
                {
                    text: "I use it minimally or not at all—still figuring out if/how it fits",
                    profiles: { thoughtful_skeptic: 1 }
                },
                {
                    text: "I evaluate it case-by-case based on the task and client",
                    profiles: { pragmatic_strategist: 1 }
                }
            ]
        },

        // QUESTION 2
        {
            id: 2,
            type: "multiple-choice",
            question: "What's your biggest concern about AI use in consulting?",
            answers: [
                {
                    text: "Compromised quality or judgment",
                    profiles: { thoughtful_skeptic: 1 }
                },
                {
                    text: "Lack of transparency with clients",
                    profiles: { transparent_partner: 1 }
                },
                {
                    text: "The use itself—it conflicts with my values about work",
                    profiles: { principled_abstainer: 1 }
                },
                {
                    text: "Clients not knowing what they're really paying for",
                    profiles: { pragmatic_strategist: 1 }
                },
                {
                    text: "Losing the human craft that makes the work valuable",
                    profiles: { craftsmanship_guardian: 1 }
                }
            ]
        },

        // QUESTION 3 - SLIDER (Your specified question)
        {
            id: 3,
            type: "slider",
            question: "Where would you draw the line for it to still feel like 'your' work?",
            min: 0,
            max: 100,
            default: 50,
            labels: {
                left: "AI did the thinking",
                center: "50/50 collaboration",
                right: "I did the thinking"
            },
            scoring: [
                { range: [0, 35], profile: "transparent_partner" },
                { range: [36, 45], profile: "pragmatic_strategist" },
                { range: [46, 65], profile: "craftsmanship_guardian" },
                { range: [66, 85], profile: "thoughtful_skeptic" },
                { range: [86, 100], profile: "principled_abstainer" }
            ]
        },

        // QUESTION 4
        {
            id: 4,
            type: "multiple-choice",
            question: "Which statement resonates most with you?",
            answers: [
                {
                    text: "Some work should never be automated, regardless of efficiency",
                    profiles: { principled_abstainer: 1 }
                },
                {
                    text: "AI has a place, but context matters—I decide where and when",
                    profiles: { pragmatic_strategist: 1 }
                },
                {
                    text: "I need to understand the implications before I'm comfortable using AI",
                    profiles: { thoughtful_skeptic: 1 }
                },
                {
                    text: "The human element is what makes consulting valuable—AI is support at best",
                    profiles: { craftsmanship_guardian: 1 }
                },
                {
                    text: "AI is a tool like any other—use it openly and strategically",
                    profiles: { transparent_partner: 1 }
                }
            ]
        },

        // QUESTION 5
        {
            id: 5,
            type: "multiple-choice",
            question: "'I would stop using AI entirely if...' (Select the one that feels most true)",
            answers: [
                {
                    text: "It made my work feel less like mine",
                    profiles: { craftsmanship_guardian: 1 }
                },
                {
                    text: "Clients consistently said they didn't trust it",
                    profiles: {
                        transparent_partner: 1,
                        pragmatic_strategist: 1
                    }
                },
                {
                    text: "I already have—it conflicts with my fundamental values about work",
                    profiles: { principled_abstainer: 1 }
                },
                {
                    text: "It stopped delivering quality results or created more problems",
                    profiles: {
                        pragmatic_strategist: 1,
                        thoughtful_skeptic: 1
                    }
                },
                {
                    text: "Someone could show me the ethical/labor/environmental costs outweigh benefits",
                    profiles: { thoughtful_skeptic: 1 }
                }
            ]
        },

        // QUESTION 6
        {
            id: 6,
            type: "multiple-choice",
            question: "One year from now, where do you see yourself with AI?",
            answers: [
                {
                    text: "Still not using it—my stance won't change with time",
                    profiles: { principled_abstainer: 1 }
                },
                {
                    text: "Using it for specific tasks, but keeping my core work human",
                    profiles: { craftsmanship_guardian: 1 }
                },
                {
                    text: "Maybe using it more if I find applications that feel right",
                    profiles: { thoughtful_skeptic: 1 }
                },
                {
                    text: "Using it more extensively and helping others adopt it thoughtfully",
                    profiles: { transparent_partner: 1 }
                },
                {
                    text: "About the same—evaluating new tools as they emerge",
                    profiles: { pragmatic_strategist: 1 }
                }
            ]
        },

        // QUESTION 7
        {
            id: 7,
            type: "multiple-choice",
            question: "Which tension feels most real for you?",
            answers: [
                {
                    text: "How to balance speed with maintaining trust",
                    profiles: { pragmatic_strategist: 1 }
                },
                {
                    text: "How to stay competitive while I figure out my stance",
                    profiles: { thoughtful_skeptic: 1 }
                },
                {
                    text: "How to find clients who value human-only work",
                    profiles: { principled_abstainer: 1 }
                },
                {
                    text: "How to be transparent without making clients question my value",
                    profiles: { transparent_partner: 1 }
                },
                {
                    text: "How to stay efficient without compromising my craft",
                    profiles: { craftsmanship_guardian: 1 }
                }
            ]
        }
    ],

    // ==================== PROFILES ====================
    // Define the 5 consultant profiles

    profiles: {
        transparent_partner: {
            name: "The Transparent Partner",
            tagline: "AI as an efficiency multiplier, transparency as your trademark",
            description: "You see AI as a tool that enhances your work, and transparency is your north star. You're comfortable using AI across many tasks—research, drafting, analysis—but you want clients to understand how and where you're using it. You see disclosure as a competitive advantage, not a risk. Your strength: Clients know exactly what they're getting, and you're positioned as an honest guide through the AI landscape.",
            traits: [
                "Transparency-focused",
                "Efficiency-driven",
                "Client-centered communication"
            ],
            recommendation: "Develop clear disclosure language for contracts and kick-off meetings. Create a simple visual or FAQ explaining your AI workflow. Practice explaining your process in 2-3 sentences that clients can understand without technical details."
        },

        pragmatic_strategist: {
            name: "The Pragmatic Strategist",
            tagline: "Strategic about efficiency, protective about quality",
            description: "You see AI as a competitive advantage but want to be thoughtful about where it fits. You evaluate AI use case-by-case, task-by-task. You're comfortable with AI for internal work, but cautious about client-facing deliverables. You think about ROI, risk, and client perception, and you adjust based on client sensitivity and project stakes.",
            traits: [
                "Context-specific decisions",
                "Risk-aware",
                "Balanced approach"
            ],
            recommendation: "Create internal guidelines for AI use by task type and client sensitivity. Develop a decision framework: When to use AI? When to avoid it? When to disclose? Identify your 'no-go zones' where AI is always off-limits."
        },

        craftsmanship_guardian: {
            name: "The Craftsmanship Guardian",
            tagline: "Protecting the human heart of consulting work",
            description: "You value the human element of consulting work and see AI as potentially undermining what makes your expertise valuable. You might use AI for research or administrative tasks, but the thinking needs to be yours. You worry AI could dilute what makes your work valuable, and you see consulting as a craft that requires human mastery.",
            traits: [
                "Human judgment focus",
                "Quality-driven",
                "Craft integrity"
            ],
            recommendation: "Define specific boundaries: what tasks AI can touch vs. which must stay fully human. Identify 2-3 time-consuming tasks where AI won't compromise quality (like formatting, research aggregation). Articulate what makes your human judgment irreplaceable."
        },

        thoughtful_skeptic: {
            name: "The Thoughtful Skeptic",
            tagline: "Taking time to think while others rush forward",
            description: "You're cautious about AI—not from technophobia, but from thoughtfulness. You use it minimally (or not yet) while you think through the implications. You're concerned about quality control, what it means for your profession, or whether it really delivers on its promises. You refuse to rush into something just because everyone else is doing it.",
            traits: [
                "Thoughtfully cautious",
                "Quality-focused",
                "Reflective decision-making"
            ],
            recommendation: "Identify 1-2 low-risk AI applications to experiment with (grammar checking, research aggregation). Set a timeline to revisit your stance—what would you need to see/learn to feel differently? Develop language to explain your approach to clients as thoughtful, not technophobic."
        },

        principled_abstainer: {
            name: "The Principled Abstainer",
            tagline: "Holding the line on what matters",
            description: "You don't use AI, period. This might be about labor displacement, data exploitation, environmental impact, craft integrity, consent, or what automation does to human expertise. You believe some work should stay human, regardless of efficiency gains. This is a professional and ethical stance, not a technological preference. You're not 'waiting to be convinced'—you've made your decision.",
            traits: [
                "Values-driven",
                "Principled stance",
                "Human-only approach"
            ],
            recommendation: "Develop language that frames your stance as a premium value proposition, not a limitation. Consider targeting mission-driven organizations, high-stakes decisions, or clients who share your values. Connect with other professionals holding this line—you're not alone."
        }
    }
};

// ==================== CUSTOMIZATION TIPS ====================
/*

MULTIPLE-CHOICE QUESTIONS:
- Each question has 5 answer options
- Each answer assigns 1 point to one or more profiles
- Answers are randomized when quiz loads (except slider)
- Some answers can map to multiple profiles (see Question 5)

SCORING STRATEGY:
- Simple counting: profile with most points wins
- Each answer typically gives 1 point to its matching profile
- Question 3 (slider) gives 5 points to matched profile (stronger weight)
- Ties use Question 4 as tiebreaker

ANSWER RANDOMIZATION:
- Answer order is randomized when quiz loads
- Scoring still works correctly after randomization
- Slider labels are NOT randomized (left/center/right stay in order)

EXAMPLE:
{
    text: "I would prioritize transparency above all else",
    profiles: {
        transparent_partner: 1    // Gives 1 point to this profile
    }
}

SPLIT SCORING EXAMPLE (see Question 5):
{
    text: "Clients consistently said they didn't trust it",
    profiles: {
        transparent_partner: 1,
        pragmatic_strategist: 1   // Gives 1 point to BOTH profiles
    }
}

*/
