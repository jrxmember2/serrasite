[CmdletBinding()]
param(
    [string] $ZoneId = $env:CLOUDFLARE_ZONE_ID,
    [switch] $DnsOnly
)

$ErrorActionPreference = 'Stop'
$zoneName = 'ancorahub.com.br'
$recordName = "ancoraline.$zoneName"
$originIp = '83.149.90.69'
$api = 'https://api.cloudflare.com/client/v4'
$proxied = -not $DnsOnly.IsPresent

if (-not $env:CLOUDFLARE_API_TOKEN) {
    throw 'Defina CLOUDFLARE_API_TOKEN com permissão Zone / DNS / Edit na zona ancorahub.com.br.'
}
$headers = @{ Authorization = "Bearer $env:CLOUDFLARE_API_TOKEN" }

if (-not $ZoneId) {
    $zones = Invoke-RestMethod -Uri "$api/zones?name=$zoneName&status=active" -Headers $headers
    if (-not $zones.success -or @($zones.result).Count -ne 1) {
        throw 'A zona ativa não foi encontrada. Forneça -ZoneId com o identificador no painel Cloudflare.'
    }
    $ZoneId = $zones.result[0].id
}
if ($ZoneId -notmatch '^[a-fA-F0-9]{32}$') {
    throw 'ZoneId precisa ser o identificador de 32 caracteres da zona ancorahub.com.br.'
}

$endpoint = "$api/zones/$ZoneId/dns_records"
$records = Invoke-RestMethod -Uri "${endpoint}?name.exact=$recordName" -Headers $headers
if (-not $records.success) { throw 'Não foi possível consultar os registros atuais.' }
$addressRecords = @($records.result | Where-Object { $_.name -eq $recordName -and $_.type -in @('A', 'AAAA', 'CNAME') })
$matching = @($addressRecords | Where-Object { $_.type -eq 'A' -and $_.content -eq $originIp })

if ($addressRecords.Count -gt 1 -or ($addressRecords.Count -eq 1 -and $matching.Count -ne 1)) {
    throw "Há um destino existente para $recordName. Confira o registro no painel antes de prosseguir."
}

if ($matching.Count -eq 0) {
    $body = @{
        type = 'A'
        name = $recordName
        content = $originIp
        proxied = $proxied
        ttl = 1
    } | ConvertTo-Json -Compress
    $change = Invoke-RestMethod -Method Post -Uri $endpoint -Headers $headers -ContentType 'application/json' -Body $body
} elseif ($matching[0].proxied -ne $proxied) {
    $body = @{ proxied = $proxied; ttl = 1 } | ConvertTo-Json -Compress
    $change = Invoke-RestMethod -Method Patch -Uri "$endpoint/$($matching[0].id)" -Headers $headers -ContentType 'application/json' -Body $body
} else {
    $change = @{ success = $true; result = $matching[0] }
}

if (-not $change.success -or $change.result.proxied -ne $proxied) {
    throw 'O Cloudflare não confirmou o estado desejado do registro.'
}
$change.result | Select-Object name,type,content,proxied,ttl
