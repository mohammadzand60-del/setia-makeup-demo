param([int]$Port = 3000, [switch]$LocalOnly)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue
$setiaNodePath = if ($nodeCommand) { $nodeCommand.Source } else { Join-Path $env:USERPROFILE '.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' }
if (-not (Test-Path -LiteralPath $setiaNodePath)) { throw 'Node.js 22 or 24 LTS is required. Install Node.js and run this script again.' }
if (-not (Test-Path -LiteralPath 'node_modules/next/dist/bin/next')) { throw 'Dependencies are missing. Run pnpm install --frozen-lockfile first.' }
if (-not (Test-Path -LiteralPath '.next/BUILD_ID')) {
    & $setiaNodePath 'node_modules/next/dist/bin/next' build
    if ($LASTEXITCODE -ne 0) { throw 'The production build failed.' }
}
Write-Host "SETIA preview: http://127.0.0.1:$Port"
$setiaListenAddress = if ($LocalOnly) { '127.0.0.1' } else { '0.0.0.0' }
if (-not $LocalOnly) {
    & $setiaNodePath -e 'const os=require("node:os");for(const items of Object.values(os.networkInterfaces()))for(const i of items)if(i.family==="IPv4"&&!i.internal)console.log("SETIA network preview: http://"+i.address+":"+process.argv[1]);' $Port
    Write-Host 'Connect your phone and this computer to the same local network.'
}
& $setiaNodePath 'node_modules/next/dist/bin/next' start --hostname $setiaListenAddress --port $Port
