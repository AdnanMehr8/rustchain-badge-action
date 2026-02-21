# RustChain Mining Status Badge Action

This GitHub Action fetches live stats for a RustChain miner and generates a dynamic badge for your repository.

## Usage

Add this to your workflow `.yml`:

```yaml
- uses: AdnanHaider/rustchain-badge-action@v1
  with:
    wallet: 'your-wallet-name'
```

And put this placeholder in your `README.md`:

```markdown
![RustChain Mining](https://img.shields.io/badge/RustChain-Loading-blue)
```

The action will automatically update the URL with your live balance, current epoch, and activity status.

## Inputs

| Name | Description | Default |
|------|-------------|---------|
| `wallet` | **Required** Your RustChain miner_id | N/A |
| `node_id` | RustChain node IP/host | `50.28.86.131` |
| `file_path` | Path to file for auto-update | `README.md` |

## Outputs

| Name | Description |
|------|-------------|
| `badge_url` | The generated shields.io URL |
| `balance` | Current RTC balance |
| `status` | Active or Inactive |

---
*Built for the RustChain Bounty Program.*
