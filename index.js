const core = require('@actions/core');
const axios = require('axios');
const fs = require('fs');

async function run() {
  try {
    const wallet = core.getInput('wallet', { required: true });
    const nodeId = core.getInput('node_id') || '50.28.86.131';
    const filePath = core.getInput('file_path') || 'README.md';

    console.log(`[*] Fetching RustChain stats for wallet: ${wallet} via node ${nodeId}`);

    // 1. Fetch balance
    const balanceResp = await axios.get(`https://${nodeId}/wallet/balance?miner_id=${wallet}`, { timeout: 10000 });
    const balance = balanceResp.data.amount_rtc || 0;

    // 2. Fetch epoch / network info
    const epochResp = await axios.get(`https://${nodeId}/epoch`, { timeout: 10000 });
    const currentEpoch = epochResp.data.epoch_number || 'unknown';

    // 3. Check mining status (active if miner appears in current miner list)
    const minersResp = await axios.get(`https://${nodeId}/api/miners`, { timeout: 10000 });
    const isActive = minersResp.data.some(m => m.miner_id === wallet);
    const statusText = isActive ? 'Active' : 'Inactive';
    const statusColor = isActive ? 'brightgreen' : 'red';

    // 4. Construct Shields.io Message
    const badgeMessage = `${balance} RTC | Epoch ${currentEpoch} | ${statusText}`;
    const badgeUrl = `https://img.shields.io/badge/RustChain-${encodeURIComponent(badgeMessage)}-${statusColor}`;

    console.log(`[+] Status: ${statusText} | Balance: ${balance} RTC`);
    console.log(`[+] Badge URL: ${badgeUrl}`);

    // 5. Update File (Optional - if user wants auto-injection)
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');
        const badgeRegex = /\[!\[RustChain Mining\].*?\]\(.*?\)/g;
        const newBadge = `![RustChain Mining](${badgeUrl})`;
        
        if (badgeRegex.test(content)) {
            content = content.replace(badgeRegex, newBadge);
            fs.writeFileSync(filePath, content);
            console.log(`[+] Updated ${filePath} with live badge.`);
        } else {
            console.log(`[!] No existing badge found in ${filePath}. Use: ![RustChain Mining](URL) to enable auto-updates.`);
        }
    }

    core.setOutput('badge_url', badgeUrl);
    core.setOutput('balance', balance.toString());
    core.setOutput('status', statusText);

  } catch (error) {
    core.setFailed(`Action failed: ${error.message}`);
  }
}

run();
