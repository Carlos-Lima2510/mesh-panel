param(
    [string]$InterfaceAlias
)

$ErrorActionPreference = 'Stop'

try {
    $adapter = Get-NetAdapter -Physical |
        Where-Object {
            $_.Status -eq 'Up' -and $_.MediaConnectionState -eq 'Connected' -and
            (-not $InterfaceAlias -or $_.Name -eq $InterfaceAlias)
        } |
        Select-Object -First 1

    if (-not $adapter) {
        exit 0
    }

    $ifIndex = $adapter.InterfaceIndex

    $ipObj = Get-NetIPAddress -InterfaceIndex $ifIndex -AddressFamily IPv4 -ErrorAction SilentlyContinue |
        Where-Object { $_.IPAddress -notlike '169.254.*' -and $_.IPAddress -ne '127.0.0.1' } |
        Select-Object -First 1

    $ipActual      = $ipObj.IPAddress
    $prefixActual  = $ipObj.PrefixLength
    $eraEstatica   = ($null -ne $ipObj -and $ipObj.PrefixOrigin -eq 'Manual')
    $gatewayActual = (Get-NetRoute -InterfaceIndex $ifIndex -AddressFamily IPv4 -DestinationPrefix '0.0.0.0/0' -ErrorAction SilentlyContinue |
        Select-Object -First 1).NextHop
    $dnsActual     = (Get-DnsClientServerAddress -InterfaceIndex $ifIndex -AddressFamily IPv4 -ErrorAction SilentlyContinue).ServerAddresses

    Set-NetIPInterface -InterfaceIndex $ifIndex -AddressFamily IPv4 -Dhcp Enabled -ErrorAction SilentlyContinue
    ipconfig /renew "$($adapter.Name)" 2>&1 | Out-Null

    $nuevaIP = $null
    for ($i = 0; $i -lt 30; $i++) {
        Start-Sleep -Seconds 2
        $direcciones = @(Get-NetIPAddress -InterfaceIndex $ifIndex -AddressFamily IPv4 -ErrorAction SilentlyContinue).IPAddress
        $nuevaIP = $direcciones | Where-Object { $_ -like '10.*' } | Select-Object -First 1
        if (-not $nuevaIP) {
            $nuevaIP = $direcciones | Where-Object { $_ -like '169.254.*' } | Select-Object -First 1
        }
        if ($nuevaIP) { break }
    }

    if ($nuevaIP -like '10.*') {
        Set-DnsClientServerAddress -InterfaceIndex $ifIndex -ResetServerAddresses
        Write-Output "Red universitaria confirmada ($nuevaIP). DHCP consolidado."
    }
    elseif ($nuevaIP -like '169.254.*' -and $eraEstatica -and $ipActual) {
        Set-NetIPInterface -InterfaceIndex $ifIndex -AddressFamily IPv4 -Dhcp Disabled -ErrorAction SilentlyContinue
        Remove-NetIPAddress -InterfaceIndex $ifIndex -AddressFamily IPv4 -Confirm:$false -ErrorAction SilentlyContinue
        Get-NetRoute -InterfaceIndex $ifIndex -AddressFamily IPv4 -DestinationPrefix '0.0.0.0/0' -ErrorAction SilentlyContinue |
            Remove-NetRoute -Confirm:$false -ErrorAction SilentlyContinue

        $paramsIP = @{
            InterfaceIndex = $ifIndex
            AddressFamily  = 'IPv4'
            IPAddress      = $ipActual
            PrefixLength   = if ($prefixActual) { $prefixActual } else { 24 }
            ErrorAction    = 'SilentlyContinue'
        }
        if ($gatewayActual) {
            $paramsIP['DefaultGateway'] = $gatewayActual
        }

        New-NetIPAddress @paramsIP | Out-Null

        if ($dnsActual -and $dnsActual.Count -gt 0) {
            Set-DnsClientServerAddress -InterfaceIndex $ifIndex -ServerAddresses $dnsActual -ErrorAction SilentlyContinue
        }

        Write-Output "Red aislada de practicas detectada. Rollback ejecutado a $ipActual/$($paramsIP.PrefixLength)."
    }
}
catch {
    Write-Warning "Fallo durante la ejecucion del script de remediacion de red: $_"
}
