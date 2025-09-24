<#
Usage: Run this script in PowerShell on your machine to prepare SSH keys (if needed), add GitHub to known_hosts, and push the current repo to the given remote.

It will:
- create an ed25519 SSH key at ~/.ssh/id_ed25519 if one doesn't exist (no passphrase)
- start ssh-agent and add the key
- add GitHub's host key to known_hosts (via ssh-keyscan if available)
- copy the public key to the clipboard and prompt you to add it to GitHub
- set the remote origin to the provided URL and push the current branch

Note: You must still add the public key to your GitHub account (Settings → SSH and GPG keys).
#>

param(
  [string]$RemoteUrl = 'git@github.com:mar1n29/AD-Project.git',
  [string]$KeyPath = "$env:USERPROFILE\.ssh\id_ed25519"
)

function Write-Log($msg){ Write-Host "[push-script] $msg" }

Set-Location -Path (Split-Path -Path $MyInvocation.MyCommand.Definition -Parent) | Out-Null
Set-Location -Path (Join-Path -Path $PSScriptRoot -ChildPath '..') | Out-Null

Write-Log "Using remote: $RemoteUrl"

if (-not (Test-Path -Path $KeyPath)){
  Write-Log "SSH key not found at $KeyPath — generating ed25519 key without passphrase..."
  ssh-keygen -t ed25519 -f $KeyPath -N "" -C "$(whoami)@$(hostname)" | Out-Null
  if ($LASTEXITCODE -ne 0){ Write-Error "ssh-keygen failed"; exit 1 }
} else {
  Write-Log "SSH key exists at $KeyPath"
}

# Start ssh-agent if not running
try{
  if ((Get-Service -Name ssh-agent -ErrorAction SilentlyContinue).Status -ne 'Running'){
    Write-Log "Starting ssh-agent service..."
    Start-Service ssh-agent
  }
}catch{
  Write-Log "Could not start ssh-agent service automatically. You may need to run PowerShell as Administrator. Continuing..."
}

Write-Log "Adding SSH key to agent..."
ssh-add $KeyPath
if ($LASTEXITCODE -ne 0){ Write-Log "ssh-add returned non-zero exit. If it failed, try running PowerShell as admin and re-run this script." }

# Add GitHub host key to known_hosts
if (Get-Command ssh-keyscan -ErrorAction SilentlyContinue){
  Write-Log "Adding GitHub host key to known_hosts via ssh-keyscan..."
  ssh-keyscan github.com | Out-File -FilePath "$env:USERPROFILE\.ssh\known_hosts" -Append -Encoding ascii
} else {
  Write-Log "ssh-keyscan not found. The first interactive SSH test will prompt to add GitHub to known_hosts." 
}

# Show public key and copy to clipboard
if (Test-Path "$KeyPath.pub"){
  Write-Log "Copying public key to clipboard (you will paste it into GitHub)."
  Get-Content "$KeyPath.pub" | Set-Clipboard
  Write-Host "Public key copied to clipboard. Open https://github.com/settings/ssh/new and paste it."
  Read-Host "Press Enter after you add the SSH key to GitHub"
} else {
  Write-Error "Public key not found at $KeyPath.pub"
  exit 1
}

Write-Log "Setting remote origin to $RemoteUrl"
git remote remove origin 2>$null; git remote add origin $RemoteUrl

Write-Log "Pushing current branch to origin (you may be prompted to confirm host key or authenticate)..."
git push -u origin main
if ($LASTEXITCODE -eq 0){ Write-Log "Push succeeded." } else { Write-Error "Push failed. Inspect errors above." }
