param(
    [string]$InterfaceAlias
)

$ErrorActionPreference = 'Continue'

$adaptadores = @(Get-NetAdapter -IncludeHidden -ErrorAction SilentlyContinue | Where-Object {
    $_.HardwareInterface -and -not $_.Virtual -and
    (-not $InterfaceAlias -or $_.Name -eq $InterfaceAlias) -and
    ($_.MediaType -eq '802.3' -or $_.PhysicalMediaType -eq '802.3' -or $_.InterfaceDescription -notmatch 'Wi-Fi|Wireless|Bluetooth')
})

foreach ($adapter in $adaptadores) {
    $nombre = $adapter.Name

    try {
        if ($adapter.AdminStatus -eq 'Down' -or $adapter.Status -in @('Disabled', 'Not Present')) {
            Enable-NetAdapter -Name $nombre -IncludeHidden -Confirm:$false -ErrorAction SilentlyContinue
            Start-Sleep -Milliseconds 1500
        }

        $ifIndex = (Get-NetAdapter -Name $nombre -IncludeHidden -ErrorAction SilentlyContinue).InterfaceIndex

        & netsh interface ipv4 set address name="$nombre" source=dhcp | Out-Null
        & netsh interface ipv4 set dnsservers name="$nombre" source=dhcp | Out-Null
        if ($null -ne $ifIndex) {
            Set-NetIPInterface -InterfaceIndex $ifIndex -AddressFamily IPv4 -Dhcp Enabled -ErrorAction SilentlyContinue
            Set-DnsClientServerAddress -InterfaceIndex $ifIndex -ResetServerAddresses -ErrorAction SilentlyContinue
        }

        Restart-NetAdapter -Name $nombre -IncludeHidden -Confirm:$false -ErrorAction Stop
        Write-Output "Remediacion DHCP aplicada correctamente en '$nombre'."
    }
    catch {
        Write-Warning "Aviso durante la remediacion del adaptador '$nombre': $_"
    }
    finally {
        $estadoActual = Get-NetAdapter -Name $nombre -IncludeHidden -ErrorAction SilentlyContinue
        if ($null -ne $estadoActual -and ($estadoActual.AdminStatus -eq 'Down' -or $estadoActual.Status -in @('Disabled', 'Not Present'))) {
            Enable-NetAdapter -Name $nombre -IncludeHidden -Confirm:$false -ErrorAction SilentlyContinue
        }
    }
}
