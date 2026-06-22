export default async function handler(req, res) {
    // Enable CORS for instant access anywhere
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    const { query } = req.query;

    if (!query) {
        return res.status(400).send(JSON.stringify([{ error: "No query provided", Credit: "@RichUniversal" }], null, 2));
    }

    const apiUrl = `https://rootx-osint.in/?type=aadhar_fam_v2&key=swayam&query=${query}`;

    try {
        const response = await fetch(apiUrl);
        let rawData = await response.json();

        // 1. Ensure we are working with an array regardless of how the root API sends it
        let dataArray = [];
        if (Array.isArray(rawData)) {
            dataArray = rawData;
        } else if (rawData.data && Array.isArray(rawData.data)) {
            dataArray = rawData.data; 
        } else {
            dataArray = [rawData]; 
        }

        // 2. Process each item in the array to scrub unwanted keys and add the credit
        let finalOutput = dataArray.map(item => {
            delete item.req_left;
            delete item.req_total;
            delete item.expiry;
            delete item.developer;
            delete item.success;
            delete item.msg;

            // Inject Credit into each block
            item.Credit = "@RichUniversal";
            return item;
        });

        // 3. Push the separate, standalone credit object to the very bottom
        finalOutput.push({
            "Credit": "@RichUniversal"
        });

        // Output the superfast, cleanly formatted JSON array
        return res.status(200).send(JSON.stringify(finalOutput, null, 2));
        
    } catch (error) {
        return res.status(500).send(JSON.stringify([{ error: "Error fetching data", Credit: "@RichUniversal" }], null, 2));
    }
}
