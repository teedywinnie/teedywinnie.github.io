/**
 * Mengnan's Exploration Lab
 * Renaissance Manuscript Interactive Script
 */

// ============================================
// 25 TAROT CARDS — Each mapped to a Random Thing fragment
// ============================================
const tarotDeck = [
    {
        name: "The Fool",
        number: "0",
        meaning: "New beginnings, innocence, spontaneity, a free spirit",
        desc: "Born on the same day as Elon Musk, I've adopted his 'never settle' mindset and a commitment to bold exploration.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="180" r="50" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 130 L100 80 M85 95 L100 80 L115 95" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="100" cy="60" r="15" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 200 Q100 220 130 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="60" cy="220" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="140" cy="220" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Magician",
        number: "I",
        meaning: "Manifestation, resourcefulness, power, inspired action",
        desc: "I was recognized as the team's 'App Hunter,' constantly exploring the latest software for work and play.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <rect x="60" y="180" width="80" height="60" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="80" cy="200" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M120 190 L120 210 M110 200 L130 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M75 220 L85 220" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M115 220 L125 220" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 100 Q100 70 130 100 Q100 130 70 100" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 85 L115 115 M115 85 L85 115" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The High Priestess",
        number: "II",
        meaning: "Intuition, sacred knowledge, divine feminine, the subconscious",
        desc: "I recharge through deep reading on history, psychology, and investment.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <rect x="50" y="100" width="15" height="120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <rect x="135" y="100" width="15" height="120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M57 100 L57 90 M65 100 L65 85" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M142 100 L142 90 M150 100 L150 85" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="70" r="25" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 60 Q100 50 110 60" fill="none" stroke="currentColor" stroke-width="1"/>
            <rect x="85" y="160" width="30" height="40" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 170 L110 170 M90 180 L110 180 M90 190 L110 190" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Empress",
        number: "III",
        meaning: "Femininity, beauty, nature, nurturing, abundance",
        desc: "My name reflects my personality and pursuit – bravery, vitality and boundless growth.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M70 200 L70 140 Q70 120 100 120 Q130 120 130 140 L130 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 200 L140 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 140 Q70 110 90 100" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M120 140 Q130 110 110 100" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="90" r="3" fill="currentColor"/>
            <path d="M60 160 Q50 150 55 140 Q60 150 60 160" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M140 160 Q150 150 145 140 Q140 150 140 160" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 180 Q100 170 110 180" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Emperor",
        number: "IV",
        meaning: "Authority, establishment, structure, a father figure",
        desc: "Working side by side with executives since early career gives me access to high-level perspectives, both in small and large tech companies representing China innovation.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M60 200 L60 130 Q60 110 100 110 Q140 110 140 130 L140 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M50 200 L150 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="70" cy="125" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M62 125 L78 125 M70 117 L70 133" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="125" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M122 125 L138 125 M130 117 L130 133" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="160" r="15" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 145 L100 175 M85 160 L115 160" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Hierophant",
        number: "V",
        meaning: "Spiritual wisdom, religious beliefs, conformity, tradition",
        desc: "Since young, I have been obsessed with understanding what's beneath, from math to complex legal terms, shaping me into a hard-core professional and a reliable partner in workplace.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <rect x="50" y="100" width="15" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <rect x="135" y="100" width="15" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M70 80 Q100 60 130 80 Q120 100 100 95 Q80 100 70 80" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 75 Q100 70 115 75" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="75" cy="180" r="6" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M75 174 L75 186 M69 180 L81 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="125" cy="180" r="6" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M125 174 L125 186 M119 180 L131 180" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Lovers",
        number: "VI",
        meaning: "Love, harmony, relationships, values alignment, choices",
        desc: "I have many colleague-turned-friends, building connection through genuine curiosity, like reaching out to author of interesting articles.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="60" r="20" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 50 L100 40 L110 50" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 70 L100 55 L115 70" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="150" r="18" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="150" r="18" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M88 150 L112 150" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 168 L70 200 M130 168 L130 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="60" cy="210" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M60 198 L60 210 L52 204 M60 210 L68 204" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="140" cy="210" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M140 198 L140 210 L132 204 M140 210 L148 204" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Chariot",
        number: "VII",
        meaning: "Control, willpower, success, action, determination",
        desc: "Go-karting is where I find relief and courage. Racing to the full force helps me feel truly empowered and rediscover myself.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M50 180 L150 180 L140 160 L60 160 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M70 160 L70 140 Q70 130 80 130 L120 130 Q130 130 130 140 L130 160" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="60" cy="190" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M60 178 L60 202 M48 190 L72 190" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="140" cy="190" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M140 178 L140 202 M128 190 L152 190" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="80" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="60" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="80" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="85" cy="100" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="115" cy="100" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Strength",
        number: "VIII",
        meaning: "Strength, courage, persuasion, influence, compassion",
        desc: "I spent a decade overcoming chronical asthma, gaining countless acts of kindness from teachers, friends and classmates.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="85" cy="140" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M75 130 Q85 120 95 130" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 140 Q85 110 100 140" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="85" cy="140" r="3" fill="currentColor"/>
            <path d="M115 120 Q135 120 135 140 Q135 160 115 160" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M115 130 Q125 130 125 140 Q125 150 115 150" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="125" cy="135" r="2" fill="currentColor"/>
            <path d="M100 100 Q115 85 130 100 Q115 115 100 100" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Hermit",
        number: "IX",
        meaning: "Soul-searching, introspection, being alone, inner guidance",
        desc: "Even working until midnight, I commit to at least 30 minutes' reading daily before bedtime.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="120" r="25" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 115 L95 120 L90 125" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 95 L100 70" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 70 L115 70" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 200 L85 150 L100 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 200 L115 150 L130 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 200 L140 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M55 205 L145 205" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Wheel of Fortune",
        number: "X",
        meaning: "Good luck, karma, life cycles, destiny, a turning point",
        desc: "I embrace uncertainty for attractive opportunities, driving me relocate to Hong Kong during peak of Covid.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="140" r="50" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="100" cy="140" r="35" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 90 L100 105 M100 175 L100 190 M50 140 L65 140 M135 140 L150 140" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 110 Q85 100 100 110" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="75" cy="180" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 175 L80 185 M80 175 L70 185" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="125" cy="180" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M118 180 L132 180 M125 173 L125 187" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Justice",
        number: "XI",
        meaning: "Justice, fairness, truth, cause and effect, law",
        desc: "The way I challenge bias and misperception is to prove them wrong.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M100 80 L100 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M70 120 L130 120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M55 120 Q70 140 85 120" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M115 120 Q130 140 145 120" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 200 L130 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 200 L90 140 L110 140 L115 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="135" r="3" fill="currentColor"/>
        </svg>`
    },
    {
        name: "The Hanged Man",
        number: "XII",
        meaning: "Pause, surrender, letting go, new perspectives",
        desc: "Spent nearly three years adapting to a drastically working style in a big platform brings me trauma but make me more clear of what matters most to me.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M100 60 L100 100" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M80 80 Q100 60 120 80" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="140" r="25" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 125 L115 155" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M115 125 L85 155" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="140" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 180 L70 220" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M130 180 L130 220" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 220 L80 220" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M120 220 L140 220" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Death",
        number: "XIII",
        meaning: "Endings, change, transformation, transition",
        desc: "Leaving big tech is a reflection and relief for me.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="80" cy="120" r="15" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 105 L80 135 M65 120 L95 120" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 110 L90 130 M90 110 L70 130" fill="none" stroke="currentColor" stroke-width="1"/>
            <line x1="95" y1="120" x2="120" y2="120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <rect x="120" y="100" width="25" height="40" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M125 110 L140 110 M125 120 L140 120 M125 130 L140 130" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M60 180 Q100 160 140 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="175" r="5" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="175" r="5" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Temperance",
        number: "XIV",
        meaning: "Balance, moderation, patience, purpose, meaning",
        desc: "Five years in the municipal youth chorus taught me to appreciate the unique necessity of every voice part, realizing they are complementary, not competitive in creating harmonious melody.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="100" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 90 Q100 85 110 90" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 120 L100 160" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 140 Q70 130 70 150 Q70 170 85 160" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M115 140 Q130 130 130 150 Q130 170 115 160" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 170 Q60 180 60 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M120 170 Q140 180 140 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 200 Q100 190 115 200" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Devil",
        number: "XV",
        meaning: "Shadow self, attachment, addiction, restriction, sexuality",
        desc: "I annually donated a small portion of my income to NGOs—my vote against unessential consumption and for helping those in need.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M85 80 Q100 60 115 80 Q130 100 115 120 Q100 140 85 120 Q70 100 85 80" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="95" cy="95" r="3" fill="currentColor"/>
            <circle cx="105" cy="95" r="3" fill="currentColor"/>
            <path d="M95 110 Q100 115 105 110" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 140 L70 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M130 140 L130 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 180 L80 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M120 180 L140 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 140 L100 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <polygon points="100,190 105,200 95,200" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Tower",
        number: "XVI",
        meaning: "Sudden change, upheaval, chaos, revelation, awakening",
        desc: "My experience in these companies are live business cases including the strategic failure of all-in second growth curve, the incompatibility of a star business model in the U.S. with China social context.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M70 200 L70 100 L85 80 L100 100 L100 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 200 L100 90 L115 70 L130 90 L130 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 100 L140 100" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M50 80 L150 80" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M75 60 L85 80" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 50 L100 100" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M125 60 L115 80" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="85" cy="140" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="115" cy="160" r="6" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The Star",
        number: "XVII",
        meaning: "Hope, faith, purpose, renewal, spirituality",
        desc: "'I am not alone' become my greatest courage when facing challenges and what I pass on to others in difficult times.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M100 60 L100 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 80 Q100 70 115 80" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 160 Q85 150 100 160 Q115 150 130 160" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="75" cy="180" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 175 L80 185 M80 175 L70 185" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="125" cy="180" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M120 175 L130 185 M130 175 L120 185" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="60" cy="100" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="140" cy="90" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="70" r="2" fill="currentColor"/>
            <circle cx="70" cy="70" r="2" fill="currentColor"/>
        </svg>`
    },
    {
        name: "The Moon",
        number: "XVIII",
        meaning: "Illusion, fear, anxiety, subconscious, intuition",
        desc: "My friends describe me as 'beneath a calm face, a wild heart' as I constantly seek opportunities to venture beyond the ordinary.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M120 60 Q90 60 90 90 Q90 120 120 120 Q110 105 110 90 Q110 75 120 60" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M70 160 Q60 150 60 170 Q60 190 70 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M130 160 Q140 150 140 170 Q140 190 130 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 200 Q85 190 85 210 Q85 230 100 220" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 215 L95 220 L90 225" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="80" cy="80" r="3" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="140" cy="100" r="2" fill="currentColor"/>
        </svg>`
    },
    {
        name: "The Sun",
        number: "XIX",
        meaning: "Positivity, fun, warmth, success, vitality",
        desc: "I love designing fresh and memorable experiences where my creativity shines. I feel energized on these projects like orchestrating school dramas, directing New Year Gala, and curating team trips.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="70" r="25" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 35 L100 45 M100 95 L100 105 M65 70 L75 70 M125 70 L135 70 M75 45 L82 52 M118 88 L125 95 M125 45 L118 52 M82 88 L75 95" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="150" r="18" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 132 L100 168 M82 150 L118 150" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 180 Q100 170 130 180 L130 210 Q100 200 70 210 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="85" cy="195" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="115" cy="195" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Judgement",
        number: "XX",
        meaning: "Judgement, rebirth, inner calling, absolution",
        desc: "My important decisions are made in seconds, from going overseas for volunteer and academic exchange to joining a bold tech company.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M100 50 L100 90" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="100" cy="70" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 65 L100 75 L110 65" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 140 L115 140 L105 180 L95 180 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M95 150 L105 150" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="200" r="15" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 185 L70 215 M55 200 L85 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="200" r="15" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M130 185 L130 215 M115 200 L145 200" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "The World",
        number: "XXI",
        meaning: "Completion, integration, accomplishment, travel",
        desc: "The conviction that 'a smooth sea never makes a skilled sailor' drives my career progression. I always want to be a small fish in a big pod.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="140" r="50" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <ellipse cx="100" cy="140" rx="50" ry="20" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M50 140 Q75 120 100 140 Q125 160 150 140" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 90 L100 190" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="100" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M65 95 L75 105 M75 95 L65 105" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="100" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M125 95 L135 105 M135 95 L125 105" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="180" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="180" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Page of Wands",
        number: "Page",
        meaning: "Inspiration, ideas, discovery, limitless potential, free spirit",
        desc: "I hold great passion for latest gadgets. They connected me to a larger world and fueled my curiosity to explore.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="130" r="20" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 120 Q100 115 110 120" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 150 L100 200" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 170 Q80 160 85 150" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M110 170 Q120 160 115 150" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 200 L115 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 210 L110 210" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="80" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 72 L100 88 M92 80 L108 80" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Page of Cups",
        number: "Page",
        meaning: "Creative opportunities, curiosity, possibility, exploration",
        desc: "Selecting gifts is my natural talent, as I constantly surprises people by understanding what truly excites them.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <circle cx="100" cy="130" r="18" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M92 122 Q100 118 108 122" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 148 L100 190" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 165 Q75 155 80 145" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M115 165 Q125 155 120 145" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 190 L120 190" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 200 L115 200" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 175 Q100 185 110 175" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="175" r="5" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "King of Pentacles",
        number: "King",
        meaning: "Wealth, business, leadership, security, discipline, abundance",
        desc: "My innate instinction translated into my investment in Tesla at a fairly reasonable price, which generates 50% gain in 7 months.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M60 180 L60 130 Q60 110 100 110 Q140 110 140 130 L140 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M50 180 L150 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cx="80" cy="125" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M75 120 L85 130 M85 120 L75 130" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="120" cy="125" r="10" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="155" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 140 L100 170 M85 155 L115 155" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Queen of Swords",
        number: "Queen",
        meaning: "Independent, unbiased judgement, clear boundaries, direct communication",
        desc: "Recognizing that my peers with sell-side backgrounds had an inherent speed advantage, I integrated AI tools into my workflow to achieve similar fastness without much efforts.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M60 180 L60 130 Q60 110 100 110 Q140 110 140 130 L140 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M50 180 L150 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 80 L100 160" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 90 L100 80 L110 90" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="70" cy="95" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="130" cy="95" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M60 85 Q80 70 100 85 Q120 70 140 85" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Ace of Swords",
        number: "Ace",
        meaning: "Breakthrough, new ideas, mental clarity, success",
        desc: "Writing was my way to mobilize peers at school. Through it, I rallied classmates to get an unqualified teacher replaced in middle school.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M60 100 Q100 60 140 100" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M70 95 Q100 75 130 95" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 100 L100 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M85 115 L115 115" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M90 130 L110 130" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="85" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M95 80 L105 90 M105 80 L95 90" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M85 180 L115 180 L110 200 L90 200 Z" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Knight of Wands",
        number: "Knight",
        meaning: "Energy, passion, lust, action, adventure, impulsiveness",
        desc: "Winter is my favorite season, a time defined by reunion and reflection. The bustling energy from year-end get-togethers and sharing resolutions for the New Year makes the season special.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M70 180 L70 140 Q70 120 100 120 Q130 120 130 140 L130 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 180 L140 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="85" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 145 L90 155 M90 145 L80 155" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="115" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M110 145 L120 155 M120 145 L110 155" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 100 L100 120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 90 Q100 80 110 90" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Knight of Cups",
        number: "Knight",
        meaning: "Romance, charm, 'Knight in shining armour', imagination",
        desc: "The night before I left for Brussels for exchange, my roommates stayed all night helping me packing, one of my most precious moments of genuine care and friendship.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M70 180 L70 140 Q70 120 100 120 Q130 120 130 140 L130 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 180 L140 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="85" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 145 L90 155 M90 145 L80 155" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="115" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 100 L100 120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 90 Q100 80 110 90" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 160 Q105 170 100 175 Q95 170 100 160" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "Knight of Pentacles",
        number: "Knight",
        meaning: "Hard work, productivity, routine, conservatism, persistence",
        desc: "After spending 100+ hours with life coaches and counselors, I've developed strong self-awareness and healing skills. I share this energy with my teammates and friends, who have told me that I help lift them up when they are feeling down.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M70 180 L70 140 Q70 120 100 120 Q130 120 130 140 L130 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M60 180 L140 180" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="85" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M80 145 L90 155 M90 145 L80 155" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="115" cy="150" r="12" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 100 L100 120" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 90 Q100 80 110 90" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="100" cy="160" r="8" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M95 155 L105 165 M105 155 L95 165" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    },
    {
        name: "King of Swords",
        number: "King",
        meaning: "Mental clarity, intellectual power, authority, truth",
        desc: "Just as I understand people through the experiences that shape them, I analyze companies through their founders' journeys, with Acquired as my favorite podcast.",
        svg: `<svg viewBox="0 0 200 280" class="tarot-illustration">
            <path d="M60 180 L60 130 Q60 110 100 110 Q140 110 140 130 L140 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M50 180 L150 180" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M100 80 L100 150" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <path d="M90 90 L100 80 L110 90" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M70 100 Q85 90 100 100" fill="none" stroke="currentColor" stroke-width="1"/>
            <path d="M100 100 Q115 90 130 100" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="75" cy="95" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
            <circle cx="125" cy="95" r="4" fill="none" stroke="currentColor" stroke-width="1"/>
        </svg>`
    }
];

// ============================================
// NAVIGATION
// ============================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

function showSection(sectionId) {
    sections.forEach(sec => sec.classList.remove('active'));
    navLinks.forEach(link => link.classList.remove('active'));

    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add('active');
    }

    const activeLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.dataset.section;
        showSection(sectionId);
        history.pushState(null, '', `#${sectionId}`);
    });
});

window.addEventListener('popstate', () => {
    const hash = window.location.hash.slice(1) || 'about';
    showSection(hash);
});

// Initialize section from URL
const initialSection = window.location.hash.slice(1) || 'about';
showSection(initialSection);

// ============================================
// TAROT CARD DRAW
// ============================================
const tarotCard = document.getElementById('tarotCard');
const drawButton = document.getElementById('drawButton');
const tarotContent = document.getElementById('tarotContent');
const deckCount = document.querySelector('.deck-count');
const deckHint = document.getElementById('deckHint');

let isFlipped = false;
let isAnimating = false;
let currentDeck = [...tarotDeck];
let lastDrawnIndex = -1;

function shuffleDeck() {
    currentDeck = [...tarotDeck];
    lastDrawnIndex = -1;
    updateDeckCount();
}

function updateDeckCount() {
    if (deckCount) {
        deckCount.textContent = currentDeck.length;
    }
    if (deckHint) {
        if (currentDeck.length === 0) {
            deckHint.innerHTML = '';
        } else if (currentDeck.length === 31) {
            deckHint.innerHTML = '';
        } else {
            deckHint.innerHTML = '';
        }
    }
}

function drawCard() {
    if (isAnimating) return;

    if (currentDeck.length === 0) {
        shuffleDeck();
    }

    isAnimating = true;

    // Shuffle visual: if already flipped, flip back first
    if (isFlipped) {
        tarotCard.classList.remove('flipped');
        isFlipped = false;

        setTimeout(() => {
            revealCard();
        }, 400);
    } else {
        revealCard();
    }
}

function revealCard() {
    // Get random card from remaining deck
    let availableCards = [...currentDeck];

    // Remove last drawn card from available options to prevent consecutive duplicates
    if (lastDrawnIndex !== -1 && availableCards.length > 1) {
        const lastCard = tarotDeck[lastDrawnIndex];
        availableCards = availableCards.filter(c => c !== lastCard);
    }

    const randomPos = Math.floor(Math.random() * availableCards.length);
    const card = availableCards[randomPos];
    const deckIndex = currentDeck.indexOf(card);

    // Remove drawn card from deck
    currentDeck.splice(deckIndex, 1);
    lastDrawnIndex = tarotDeck.indexOf(card);
    updateDeckCount();

    // Build card content
    const cardHTML = `
        <div class="tarot-card-full">
            <div class="tarot-illustration-area">
                ${card.svg || ''}
            </div>
            <div class="tarot-card-header">
                <h3 class="tarot-name">${card.name}</h3>
            </div>
            <div class="tarot-meaning">${card.meaning}</div>
            <div class="tarot-divider"></div>
            <div class="tarot-story">"${card.desc}"</div>
        </div>
    `;

    tarotContent.innerHTML = cardHTML;

    tarotCard.classList.add('flipped');
    isFlipped = true;

    setTimeout(() => {
        isAnimating = false;
    }, 800);
}

drawButton.addEventListener('click', drawCard);
tarotCard.addEventListener('click', drawCard);

// ============================================
// SUBTLE PARALLAX FOR COMPASS ROSE
// ============================================
const compassRose = document.querySelector('.compass-rose');
if (compassRose && !window.matchMedia('(pointer: coarse)').matches) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        compassRose.style.transform = `translate(${x}px, ${y}px)`;
    });
}

// ============================================
// INK SPOT REVEAL ON SECTION TRANSITIONS
// ============================================
function inkReveal(element) {
    element.style.opacity = '0';
    element.style.transform = 'translateY(10px)';
    requestAnimationFrame(() => {
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
    });
}

// Observe active sections for ink reveal effect
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.classList.contains('active')) {
            const items = mutation.target.querySelectorAll('.gallery-item, .note-card');
            items.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateY(15px)';
                setTimeout(() => {
                    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    item.style.opacity = '1';
                    item.style.transform = '';
                }, index * 80);
            });
        }
    });
});

sections.forEach(section => {
    observer.observe(section, { attributes: true, attributeFilter: ['class'] });
});

// ============================================
// GALLERY MODAL
// ============================================
const modalOverlay = document.getElementById('modalOverlay');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const galleryLinks = document.querySelectorAll('.item-link[data-open]');

const modalContent = {
    wandering: {
        type: 'Essay',
        title: 'The Art of Wandering',
        content: `
            <p class="drop-cap">We are taught from an early age that the straight path is the virtuous one. The efficient route. The optimal solution. But I have come to suspect that this is a form of blindness disguised as clarity.</p>
            <p>Consider the flâneur—the stroller, the wanderer, the one who walks without destination. In an age obsessed with productivity, the flâneur seems almost scandalous. And yet, some of the most profound discoveries in art, science, and philosophy emerged not from targeted pursuit but from serendipitous meandering.</p>
            <p>When we wander, we loosen the grip of intention. We become receptive to patterns we did not know to look for. The brain, freed from the tyranny of a singular goal, begins to make lateral connections. It is in these moments of apparent aimlessness that the most unexpected insights arrive.</p>
            <p>But wandering requires courage. It asks us to tolerate uncertainty, to move without the comfort of a map. We fear getting lost because we confuse it with wasting time. Yet getting lost is often the most efficient path to finding something genuinely new.</p>
            <p>The next time you feel stuck, resist the urge to push harder. Instead, allow yourself to drift. Follow a curiosity that leads nowhere obvious. Trust that your mind is still working even when it appears idle.</p>
            <p>The art of wandering is the art of trusting the indirect path. And sometimes, the indirect path is the only one that leads where you truly need to go.</p>
        `
    },
    disciplines: {
        type: 'Essay',
        title: 'Between Two Disciplines',
        content: `
            <p class="drop-cap">Innovation rarely happens at the center. It thrives in the messy borders—the liminal spaces where one way of knowing meets another and both are transformed.</p>
            <p>I have always been suspicious of expertise that stays too comfortably within its own boundaries. The specialist who never looks beyond their field begins to mistake the map for the territory. They optimize within a system without questioning whether the system itself is the right one.</p>
            <p>But the spaces between disciplines are where the most interesting questions live. What happens when a poet learns to code? When a physicist studies philosophy? When a chef thinks like a chemist? These intersections are fertile ground because they force us to translate—to find the underlying patterns that connect seemingly disparate domains.</p>
            <p>The translator between worlds develops a rare skill: the ability to see what experts in each domain have become blind to. They notice the assumptions that go unquestioned. They ask the naive questions that reveal profound truths.</p>
            <p>This is not to say that depth does not matter. One must know something deeply to contribute meaningfully. But depth without breadth becomes a prison. It is the combination—the T-shaped mind, the fox who knows many things—that generates real breakthroughs.</p>
            <p>If you find yourself at the edge of your discipline, looking across at another field with curiosity, do not retreat to the safety of the center. Step forward into the borderland. That is where the future is being built.</p>
        `
    },
    imperfection: {
        type: 'Essay',
        title: 'Notes on Imperfection',
        content: `
            <p class="drop-cap">There is a peculiar beauty in the unfinished, the imperfect, the slightly broken. We spend so much energy polishing, refining, chasing an ideal of completion that always recedes before us. But perhaps the pursuit itself is the error.</p>
            <p>I have learned to love the sketch more than the finished painting. The sketch contains energy, possibility, the trace of a hand still in motion. The finished work can become rigid, locked in its own perfection. It stops breathing.</p>
            <p>Done is a kind of beautiful. The project shipped, the essay published, the code deployed—these have a vitality that the perpetually polished lack. They exist in the world, imperfect and alive, rather than dying slowly in the isolation of endless revision.</p>
            <p>Consider wabi-sabi, the Japanese aesthetic that finds beauty in impermanence and imperfection. The crack in the pottery, the asymmetry in the design, the patina of age—these are not flaws to be hidden but qualities to be celebrated. They speak of time, of use, of human touch.</p>
            <p>Our digital age tempts us toward a sterile perfection. We can edit endlessly, filter relentlessly, curate our lives into flawless surfaces. But these surfaces are thin. They have no depth, no texture, no story.</p>
            <p>Embrace the rough edge. Publish before you feel ready. Let your work carry the marks of its making. Imperfection is not the enemy of good—it is often its most human and compelling quality.</p>
        `
    },
    ideaforge: {
        type: 'Tool',
        title: 'Idea Forge',
        init: initIdeaForge
    },
    chronomap: {
        type: 'Tool',
        title: 'Chrono Mapper',
        init: initChronoMapper
    }
};

function openModal(key) {
    const data = modalContent[key];
    if (!data) return;

    modalBody.innerHTML = `
        <div class="modal-meta">${data.type}</div>
        <h2>${data.title}</h2>
        ${data.content ? `<div class="modal-essay">${data.content}</div>` : '<div id="toolContainer"></div>'}
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (data.init) {
        setTimeout(() => data.init(), 100);
    }
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

galleryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const key = link.dataset.open;
        openModal(key);
    });
});

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        closeModal();
    }
});

// ============================================
// IDEA FORGE TOOL
// ============================================
const conceptA = ['Poetry', 'Architecture', 'Biology', 'Music', 'Cooking', 'Astronomy', 'Fashion', 'Mathematics'];
const conceptB = ['Algorithms', 'Rituals', 'Stories', 'Games', 'Maps', 'Memories', 'Patterns', 'Dreams'];
const combinations = [
    'A search engine that works like a conversational poem',
    'A building that grows and adapts like living tissue',
    'A ritual for generating creative ideas',
    'A recipe book organized by emotional states',
    'A map of your life\'s turning points',
    'A language for describing dreams precisely',
    'An algorithm that composes personal anthems',
    'A game where the rules emerge from play'
];

function initIdeaForge() {
    const container = document.getElementById('toolContainer');
    container.innerHTML = `
        <div class="idea-forge-tool">
            <p>Click to combine two concepts and spark an unexpected idea:</p>
            <div class="forge-concepts">
                <div class="forge-concept" id="conceptA">Poetry</div>
                <div class="forge-plus">+</div>
                <div class="forge-concept" id="conceptB">Algorithms</div>
                <div class="forge-equals">=</div>
            </div>
            <div class="forge-result" id="forgeResult">?</div>
            <button class="forge-button" id="forgeBtn">Forge New Idea</button>
        </div>
    `;

    const cA = document.getElementById('conceptA');
    const cB = document.getElementById('conceptB');
    const result = document.getElementById('forgeResult');
    const btn = document.getElementById('forgeBtn');

    function forge() {
        cA.classList.add('sparking');
        cB.classList.add('sparking');
        result.textContent = '...';

        setTimeout(() => {
            cA.textContent = conceptA[Math.floor(Math.random() * conceptA.length)];
            cB.textContent = conceptB[Math.floor(Math.random() * conceptB.length)];
            cA.classList.remove('sparking');
            cB.classList.remove('sparking');
        }, 200);

        setTimeout(() => {
            result.textContent = combinations[Math.floor(Math.random() * combinations.length)];
        }, 500);
    }

    btn.addEventListener('click', forge);
}

// ============================================
// CHRONO MAPPER TOOL
// ============================================
function initChronoMapper() {
    const container = document.getElementById('toolContainer');
    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();
    const dayOfWeek = now.getDay();
    const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const yearProgress = (dayOfYear / 365) * 100;

    container.innerHTML = `
        <div class="chrono-mapper-tool">
            <p>Visual markers of time's passing—right now:</p>
            <div class="chrono-circles">
                <div class="chrono-circle">
                    <svg viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="56"/>
                        <circle class="progress" cx="60" cy="60" r="56" id="dayProgress"/>
                    </svg>
                    <div class="chrono-value" id="dayValue">${hour}h</div>
                    <div class="chrono-label">Day</div>
                </div>
                <div class="chrono-circle">
                    <svg viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="56"/>
                        <circle class="progress" cx="60" cy="60" r="56" id="weekProgress"/>
                    </svg>
                    <div class="chrono-value" id="weekValue">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][dayOfWeek]}</div>
                    <div class="chrono-label">Week</div>
                </div>
                <div class="chrono-circle">
                    <svg viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="56"/>
                        <circle class="progress" cx="60" cy="60" r="56" id="yearProgress"/>
                    </svg>
                    <div class="chrono-value" id="yearValue">${Math.round(yearProgress)}%</div>
                    <div class="chrono-label">Year</div>
                </div>
            </div>
            <p class="chrono-hint">Time flows differently than we plan it.</p>
        </div>
    `;

    setTimeout(() => {
        const dayProg = ((hour * 60 + minute) / 1440) * 377;
        const weekProg = ((dayOfWeek * 24 + hour) / 168) * 377;
        const yearProg = (dayOfYear / 365) * 377;

        document.getElementById('dayProgress').style.strokeDashoffset = 377 - dayProg;
        document.getElementById('weekProgress').style.strokeDashoffset = 377 - weekProg;
        document.getElementById('yearProgress').style.strokeDashoffset = 377 - yearProg;
    }, 200);
}

// ============================================
// READING NOTES - WeChat Reading Integration
// ============================================
let readingData = { books: [] };
let currentFilter = 'all';

async function loadReadingNotes() {
    try {
        const response = await fetch('reading-notes.json');
        if (!response.ok) throw new Error('Failed to load reading notes');
        readingData = await response.json();
        renderBookFilters();
        renderNotes();
    } catch (error) {
        console.log('Could not load reading notes:', error);
        // Fallback to static content if JSON fails
        document.getElementById('notesBoard').innerHTML = '<p style="text-align: center; opacity: 0.6;">Notes loading...</p>';
    }
}

function renderBookFilters() {
    const filterContainer = document.getElementById('bookFilter');
    if (!filterContainer) return;

    // Clear existing filters except "All Books"
    filterContainer.innerHTML = '<button class="filter-btn active" data-book="all">All Books</button>';

    // Add filter button for each book
    readingData.books.forEach(book => {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        btn.dataset.book = book.id;
        btn.textContent = book.title;
        filterContainer.appendChild(btn);
    });

    // Add click handlers
    filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.book;
            renderNotes();
        });
    });
}

function renderNotes() {
    const board = document.getElementById('notesBoard');
    if (!board) return;

    let allNotes = [];

    // Collect notes based on filter
    readingData.books.forEach(book => {
        if (currentFilter === 'all' || currentFilter === book.id) {
            book.notes.forEach((note, index) => {
                allNotes.push({
                    ...note,
                    bookTitle: book.title,
                    bookId: book.id,
                    index: index
                });
            });
        }
    });

    // Shuffle notes for visual variety
    allNotes.sort(() => Math.random() - 0.5);

    // Render
    if (allNotes.length === 0) {
        board.innerHTML = '<p style="text-align: center; opacity: 0.6;">No notes found.</p>';
        return;
    }

    board.innerHTML = allNotes.map((note, i) => `
        <div class="note-card" style="--rotate: ${(i % 5 - 2) * 0.8}deg">
            <div class="note-book">${escapeHtml(note.bookTitle)}</div>
            <div class="note-date">${note.date}</div>
            <p class="note-text">${escapeHtml(note.content)}</p>
            ${note.chapter ? `<div class="note-chapter">${escapeHtml(note.chapter)}</div>` : ''}
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize reading notes when page loads
// Note: Currently showing static photo note (April 8, 2026)
// To re-enable dynamic notes, uncomment the line below:
// document.addEventListener('DOMContentLoaded', loadReadingNotes);

// ============================================
// READING NOTES - Sort by date
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    var board = document.getElementById('notesBoard');
    if (board) {
        var cards = Array.from(board.querySelectorAll('.note-card'));
        cards.sort(function(a, b) {
            var dateA = a.getAttribute('data-date') || '';
            var dateB = b.getAttribute('data-date') || '';
            return dateB.localeCompare(dateA); // Newest first
        });
        cards.forEach(function(card) {
            board.appendChild(card);
        });
    }
});
