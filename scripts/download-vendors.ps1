# PowerShell script to download vendor assets and update HTML files to use local copies
# Run from repository root. This script creates src/assets/vendor/* and downloads files.

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectRoot = Resolve-Path "$root\.." | Select-Object -ExpandProperty Path
$vendorRoot = Join-Path $projectRoot "src\assets\vendor"

Write-Host "Project root: $projectRoot"
Write-Host "Vendor root: $vendorRoot"

# mappings: original URL -> local path under src/assets/vendor
$mappings = @(
    @{url='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css'; out='src/assets/vendor/bootstrap/css/bootstrap.min.css'},
    @{url='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.bundle.min.js'; out='src/assets/vendor/bootstrap/js/bootstrap.bundle.min.js'},

    @{url='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css'; out='src/assets/vendor/fontawesome/css/all.min.css'},
    @{url='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/js/all.min.js'; out='src/assets/vendor/fontawesome/js/all.min.js'},

    @{url='https://rededaprosperidade.com/assets/global/js/jquery-3.6.0.min.js'; out='src/assets/vendor/jquery/jquery-3.6.0.min.js'},
    @{url='https://cdn.jsdelivr.net/npm/web3@1.5.2/dist/web3.min.js'; out='src/assets/vendor/web3/web3.min.js'},

    @{url='https://rededaprosperidade.com/assets/global/css/line-awesome.min.css'; out='src/assets/vendor/line-awesome/line-awesome.min.css'},

    @{url='https://rededaprosperidade.com/assets/templates/basic/css/animate.css'; out='src/assets/vendor/template-basic/css/animate.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/animate.min.css'; out='src/assets/vendor/template-basic/css/animate.min.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/magnific-popup.css'; out='src/assets/vendor/magnific-popup/css/magnific-popup.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/owl.min.css'; out='src/assets/vendor/owl/css/owl.min.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/odometer.css'; out='src/assets/vendor/odometer/css/odometer.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/nice-select.css'; out='src/assets/vendor/nice-select/css/nice-select.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/main.css'; out='src/assets/vendor/template-basic/css/main.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/custom.css'; out='src/assets/vendor/template-basic/css/custom.css'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/css/flaticon.css'; out='src/assets/vendor/template-basic/css/flaticon.css'},

    @{url='https://rededaprosperidade.com/assets/templates/basic/js/magnific-popup.min.js'; out='src/assets/vendor/magnific-popup/js/magnific-popup.min.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/wow.min.js'; out='src/assets/vendor/template-basic/js/wow.min.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/owl.min.js'; out='src/assets/vendor/owl/js/owl.min.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/odometer.min.js'; out='src/assets/vendor/odometer/js/odometer.min.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/viewport.jquery.js'; out='src/assets/vendor/template-basic/js/viewport.jquery.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/nice-select.js'; out='src/assets/vendor/nice-select/nice-select.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/app.js'; out='src/assets/vendor/template-basic/js/app.js'},
    @{url='https://rededaprosperidade.com/assets/templates/basic/js/metamask.js'; out='src/assets/vendor/template-basic/js/metamask.js'},

    @{url='https://rededaprosperidade.com/assets/global/css/iziToast.min.css'; out='src/assets/vendor/iziToast/iziToast.min.css'},
    @{url='https://rededaprosperidade.com/assets/global/js/iziToast.min.js'; out='src/assets/vendor/iziToast/iziToast.min.js'}
)

# Create directories and download files
foreach ($m in $mappings) {
    $outPath = Join-Path $projectRoot $m.out
    $dir = Split-Path $outPath -Parent
    if (!(Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }

    Write-Host "Downloading $($m.url) -> $outPath"
    try {
        Invoke-WebRequest -Uri $m.url -OutFile $outPath -UseBasicParsing -ErrorAction Stop
        Write-Host "Downloaded successfully"
    } catch {
        Write-Warning "Failed to download $($m.url): $_. Exception.Message"
    }
}

# Now perform replacements in HTML files to point to local vendor copies
$files = Get-ChildItem -Path (Join-Path $projectRoot 'src') -Recurse -Include *.html
foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw -ErrorAction SilentlyContinue
    if (-not $content) { continue }

    # Compute prefix from the HTML file to vendor root
    $prefix = "assets/vendor/" # default for files in src root
    if ($file.FullName -match "\\\\src\\\\pages\\\\") { $prefix = "../assets/vendor/" }
    elseif ($file.FullName -match "\\\\src\\\\components\\\\") { $prefix = "../assets/vendor/" }

    $updated = $content
    foreach ($m in $mappings) {
        $baseUrl = $m.url -replace '\?','\?'
        # Build regex to match base URL plus optional query string
        # build a regex that matches the URL optionally followed by a query string
        $pattern = [regex]::Escape($m.url) + "(\\?[^\"']*)?"

        # compute relative path after 'src/assets/vendor/'
        $localRel = $m.out -replace '^src[\\/]+assets[\\/]+vendor[\\/]+',''
        $localRel = $localRel -replace '\\','/'
        $replacement = $prefix + $localRel

        # perform a regex replace to swap remote URL (with optional query) to local path
        $updated = [regex]::Replace($updated, $pattern, [System.Text.RegularExpressions.RegexOptions]::IgnoreCase, $null)
        # The above call returned an overload mismatch in some PS versions; fallback to -replace
        if ($updated -eq $content) {
            $updated = $content -replace $pattern, [regex]::Escape($replacement)
        } else {
            # if replacement succeeded, ensure replacement string is inserted
            $updated = $updated -replace [regex]::Escape($m.url), $replacement
        }
    }

    if ($updated -ne $content) {
        Write-Host "Updating references in $($file.FullName)"
        # backup original
        $bak = $file.FullName + '.bak'
        if (!(Test-Path $bak)) { Copy-Item -Path $file.FullName -Destination $bak -Force }
        Set-Content -Path $file.FullName -Value $updated -Encoding UTF8
    }
}

Write-Host "Done. Some files may still reference remote images or other hosts. Check .bak files for backups."