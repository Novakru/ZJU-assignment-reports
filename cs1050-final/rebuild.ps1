[CmdletBinding()]
param([switch]$Redraw)
$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot
try {
    if (-not (Test-Path -LiteralPath "output")) {
        New-Item -ItemType Directory -Path "output" | Out-Null
    }
    function Invoke-ReportTypesetting {
        param([string]$Source)
        & xelatex -output-directory=output -interaction=nonstopmode -halt-on-error $Source | Select-Object -Last 4
        if ($LASTEXITCODE -ne 0) { throw "XeLaTeX failed for $Source." }
    }
    if ($Redraw) {
        Invoke-ReportTypesetting 'framework.tex'
        Copy-Item -LiteralPath output/framework.pdf -Destination figures/architecture.pdf
        & matlab -batch memory_plots
        if ($LASTEXITCODE -ne 0) { throw "MATLAB figure export failed." }
    }
    foreach ($sourceFile in @("report.tex","chinese.tex")) {
        Invoke-ReportTypesetting $sourceFile
        Invoke-ReportTypesetting $sourceFile
        $logFile=Join-Path "output" ([IO.Path]::ChangeExtension($sourceFile, "log"))
        if (Select-String -LiteralPath $logFile -Pattern "Overfull|Missing character|undefined references" -Quiet) {
            throw "Please inspect $logFile for typesetting issues."
        }
    }
} finally {
    Pop-Location
}
