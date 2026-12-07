const SUPABASE_URL = "https://efxmyyuscuulgkvtqidf.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_VZBNksCqtl5QHaZrE2zBmg_6P-ekEIO";

const { createClient } = window.supabase;

const supabaseClient = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log("QuizQuest Supabase connected!");


async function testLeaderboardConnection() {
    const { data, error } = await supabaseClient
        .from("leaderboard")
        .select("*")
        .limit(5);

    console.error(
    "Leaderboard connection failed:",
    JSON.stringify(error, null, 2)
    );

    console.log("Leaderboard database connected!");
    console.log("Leaderboard entries:", data);
}

testLeaderboardConnection();

async function submitLeaderboardScore(playerName, score, subject, difficulty) {
    const { error } = await supabaseClient
        .from("leaderboard")
        .insert([
            {
                player_name: playerName,
                score: score,
                subject: subject,
                difficulty: difficulty
            }
        ]);

    if (error) {
        console.error("Leaderboard score submission failed:", error);
        return false;
    }

    console.log("Score successfully added to global leaderboard!");
    return true;
}
