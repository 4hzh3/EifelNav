param([switch]$Test,[switch]$NoBrowser)
$ErrorActionPreference='Stop'
function Read-Player([byte[]]$b){
    if($b.Length -lt 4900 -or $b[3852] -gt 60){return @{error='遥测版本不匹配'}}
    $id=[BitConverter]::ToString($b,24,16)
    if($id -notmatch '[1-9A-F]'){return @{error='等待玩家 ID'}}
    for($i=0;$i -lt 60;$i++){
        if([BitConverter]::ToString($b,(3940+16*$i),16) -ne $id){continue}
        $x=[BitConverter]::ToSingle($b,(3124+12*$i))
        $z=[BitConverter]::ToSingle($b,(3132+12*$i))
        if([Math]::Abs($x) -lt 1e7 -and [Math]::Abs($z) -lt 1e7 -and ($x -ne 0 -or $z -ne 0)){
            return @{x=$x;z=$z;packet=[BitConverter]::ToInt32($b,0);speed=[BitConverter]::ToInt16($b,58)}
        }
        break
    }
    return @{error='未匹配玩家坐标'}
}
function Get-Position {
    $map=$null
    $v=$null
    try {
        $map=[IO.MemoryMappedFiles.MemoryMappedFile]::OpenExisting('Local\acevo_pmf_graphics',[IO.MemoryMappedFiles.MemoryMappedFileRights]::Read)
        $v=$map.CreateViewAccessor(0,4900,[IO.MemoryMappedFiles.MemoryMappedFileAccess]::Read)
        $b=New-Object byte[] 4900
        for($n=0;$n -lt 3;$n++){
            $null=$v.ReadArray(0,$b,0,4900)
            if($v.ReadInt32(0) -eq [BitConverter]::ToInt32($b,0)){return Read-Player $b}
        }
        return @{error='等待稳定帧'}
    } catch [IO.FileNotFoundException] {return @{error='等待 EVO 遥测'}}
    catch {return @{error='遥测不可用，请检查权限或版本'}}
    finally {if($v){$v.Dispose()};if($map){$map.Dispose()}}
}
if($Test){
    $b=New-Object byte[] 4900
    $b[24]=9
    $b[3972]=9
    [BitConverter]::GetBytes([single]123.5).CopyTo($b,3148)
    [BitConverter]::GetBytes([single]-87).CopyTo($b,3156)
    $pos=Read-Player $b
    if($pos.x -ne 123.5 -or $pos.z -ne -87){throw 'bad player'}
    $b[24]=8
    if(!(Read-Player $b).error){throw 'bad uid'}
    'Player test OK'
    Get-Position
    exit
}
. (Join-Path $PSScriptRoot 'screen.ps1')
$nextScan=[datetime]::MinValue
$files=@{}
foreach($name in 'index.html','roads.js','nav.js','ui.js','ring.js','locate.js','buildings.js'){
    $files["/$name"]=[IO.File]::ReadAllBytes((Join-Path $PSScriptRoot $name))
}
foreach($file in (Get-ChildItem -LiteralPath (Join-Path $PSScriptRoot 'fronts') -File)){
    if($file.Name -match '^(\d+\.jpg|vulcan\.png)$'){
        $files["/fronts/"+$file.Name]=[IO.File]::ReadAllBytes($file.FullName)
    }
}
$windowKey=[guid]::NewGuid().ToString('N')
$browser=@("${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe","$env:ProgramFiles\Google\Chrome\Application\chrome.exe","$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe") | Where-Object {Test-Path -LiteralPath $_} | Select-Object -First 1
if(!$NoBrowser -and $browser){
    Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using System.Text;
public static class EifelFloat {
    delegate bool Callback(IntPtr window, IntPtr param);
    [DllImport("user32.dll")] static extern bool EnumWindows(Callback callback, IntPtr param);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int GetWindowText(IntPtr w,StringBuilder text,int n);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)] static extern int GetClassName(IntPtr w,StringBuilder text,int n);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr w);
    [DllImport("user32.dll")] static extern int GetWindowLong(IntPtr w,int index);
    [DllImport("user32.dll")] static extern bool SetWindowPos(IntPtr w,IntPtr order,int x,int y,int width,int height,uint flags);
    static IntPtr target;
    static bool Matches(IntPtr w,string key) {
        var buf=new StringBuilder(256);
        GetClassName(w,buf,256);
        if(!buf.ToString().StartsWith("Chrome_WidgetWin_"))return false;
        GetWindowText(w,buf,256);
        return buf.ToString().Contains("Eifel "+key.Substring(0,12));
    }
    public static int Update(string key,string action) {
        if(target==IntPtr.Zero || !Matches(target,key)){
            target=IntPtr.Zero;
            EnumWindows(delegate(IntPtr w,IntPtr unused){
                if(IsWindowVisible(w) && Matches(w,key)){target=w;return false;}
                return true;
            },IntPtr.Zero);
        }
        if(target==IntPtr.Zero)return -1;
        // SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE preserves position, size and focus.
        if(action!="/pin/state" && !SetWindowPos(target,new IntPtr(action=="/pin/on"?-1:-2),0,0,0,0,0x13))return -2;
        return (GetWindowLong(target,-20)&8)!=0 ? 1 : 0;
    }
}
'@
}
$server=[Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,18746)
$server.Start()
$url='http://127.0.0.1:18746/'
try {
    Write-Host "Eifel Nav   $url   关闭本窗口即可退出"
    if(!$NoBrowser){
        if($browser){
            Start-Process -FilePath $browser -ArgumentList @("--app=$url#float=$windowKey","--window-size=500,560")
        }else{Start-Process $url}
    }
    while($true){
        $client=$server.AcceptTcpClient()
        try {
            $client.ReceiveTimeout=400
            $client.SendTimeout=1500
            $s=$client.GetStream()
            $reader=[IO.StreamReader]::new($s)
            $line=$reader.ReadLine()
            if($line -notmatch '^(GET|POST) (/[^ ]*) HTTP/1\.[01]$'){continue}
            $method=$Matches[1]
            $path=$Matches[2]
            $hostOK=$false
            $keyOK=$false
            $originOK=$false
            while($h=$reader.ReadLine()){
                if($h -eq 'Host: 127.0.0.1:18746'){$hostOK=$true}
                if($h -eq "X-Eifel-Window: $windowKey"){$keyOK=$true}
                if($h -eq 'Origin: http://127.0.0.1:18746'){$originOK=$true}
            }
            if(!$hostOK){continue}
            if($path -eq '/'){$path='/index.html'}
            $status='200 OK'
            $type='text/javascript'
            if($method -eq 'POST'){
                if(!$keyOK -or !$originOK -or $NoBrowser -or !$browser -or $path -notin '/pin/on','/pin/off','/pin/state'){continue}
                $type='application/json'
                $state=[EifelFloat]::Update($windowKey,$path)
                $data=[Text.Encoding]::UTF8.GetBytes((@{state=$state}|ConvertTo-Json -Compress))
            } elseif($path -eq '/pos' -or $path -eq '/pos/scan'){
                $type='application/json'
                $pos=Get-Position
                if($path -eq '/pos/scan' -and !$pos.error -and [Math]::Abs($pos.speed) -lt 3 -and [datetime]::UtcNow -ge $nextScan){
                    $nextScan=[datetime]::UtcNow.AddSeconds(2)
                    try{
                        $points=[MapRead]::Capture()
                        if($points){$pos.points=$points}
                    }catch{$pos.scanError=$true}
                }
                $data=[Text.Encoding]::UTF8.GetBytes(($pos | ConvertTo-Json -Compress))
            } elseif($files.ContainsKey($path)){
                if($path -eq '/index.html'){$type='text/html'}
                if($path.EndsWith('.jpg')){$type='image/jpeg'}
                if($path.EndsWith('.png')){$type='image/png'}
                $data=$files[$path]
            } else {$status='404 Not Found';$data=[byte[]]@()}
            $head="HTTP/1.1 $status~Content-Type: $type; charset=utf-8~Cache-Control: no-store~Cross-Origin-Resource-Policy: same-origin~X-Frame-Options: DENY~Content-Length: $($data.Length)~Connection: close~~".Replace('~',"`r`n")
            $bytes=[Text.Encoding]::ASCII.GetBytes($head)
            $s.Write($bytes,0,$bytes.Length)
            $s.Write($data,0,$data.Length)
        } catch [IO.IOException] {} finally {$client.Close()}
    }
} finally {$server.Stop()}

