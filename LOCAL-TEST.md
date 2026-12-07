# PricePilot AI v2.2 — local testing (Windows)
Install Python 3.10+ and extract the ZIP. Open the folder in VS Code, then Terminal > New Terminal.
No pip installs are needed.
## Free offline test (recorded real Agensi response from 7 Dec 2026)
```powershell
py local/pricepilot.py --replay local/examples/za-s23.json
py -m unittest discover -s local/tests -v
```
Expect one candidate at R5395 and 39 excluded rows. These are historical prices, not current offers.
## Live standalone search
Create your own Serper account at https://serper.dev and check your quota/cost first. The Agensi balance does not fund this direct API.
```powershell
$env:SERPER_API_KEY = Read-Host "Enter your own Serper API key"
py local/pricepilot.py --live --approve-provider-charge --query "Samsung Galaxy S23 128GB" --budget 6000 --output results.json
Remove-Item Env:SERPER_API_KEY
```
Never commit or share keys. Live direct access requires your own key and has only been tested with a mocked HTTP request here. One request is made; no automatic retry. ZA/ZAR only for this CLI. Filters are conservative heuristics, not guaranteed exact identities or local delivery; shipping, condition, stock and total are unverified.
## Agensi mode
Use the separate v2.2 skill in an Agensi-connected agent. It quotes each search and uses Agensi's own keys. To run local filtering on a fresh Agensi result, save the raw shopping response (or its data object) as results-raw.json and pass --replay results-raw.json with the matching --query and --budget. No API key is needed for replay.
The existing Next.js web app remains available with its original SerpApi adapter (see README); it is not the new Python runner.
