
osint.js


export default async function handler(req, res) {
    // CORS aur Headers setup
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    const { number } = req.query;

    if (!number) {
        return res.status(400).json({ 
            success: false, 
            message: "Number parameter is required. Usage: ?number=9876543210",
            developer: "Rohit"
        });
    }

    // Original API endpoint
    const UPSTREAM_KEY = "Amit-Nishad50";
    const targetUrl = `https://api.naxupdate.workers.dev/api/number-info?key=${UPSTREAM_KEY}&number=${number}`;

    try {
        const response = await fetch(targetUrl);
        const data = await response.json();

        // Agar upstream API limit ya error de rahi hai
        if (!data.success || !data.data || !data.data.result) {
            return res.status(400).json({
                success: false,
                message: "Data not found or API limit reached.",
                developer: "Rohit"
            });
        }

        // Data nikaal liya
        const rawResults = data.data.result;
        const totalRecords = data.data.count || rawResults.length;

        // Final clean response (No original owner/branding)
        const finalResponse = {
            success: true,
            developer: "Rohit", 
            channel: "https://t.me/+CKvAKULTTccxYzA9", 
            target_number: number,
            total_records: totalRecords,
            result: rawResults // Asli data
        };

        return res.status(200).json(finalResponse);

    } catch (error) {
        return res.status(500).json({ 
            success: false, 
            message: "Internal Server Error.",
            developer: "Rohit"
        });
    }
}
