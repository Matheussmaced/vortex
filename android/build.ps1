# Gera android/vortex-tv.apk sem Gradle, só com as ferramentas do SDK.
# Uso: .\android\build.ps1 -Url http://192.168.0.8:3002
param(
  [string]$Url = "http://192.168.0.8:3002",
  [string]$Sdk = $env:ANDROID_HOME,
  [string]$Java = $(if ($env:JAVA_HOME) { $env:JAVA_HOME } else { "D:\Android\jbr" })
)
$ErrorActionPreference = "Stop"
$env:JAVA_HOME = $Java
$tools = "$Sdk\build-tools\36.0.0"
$androidJar = "$Sdk\platforms\android-36\android.jar"
$root = $PSScriptRoot
$out = "$root\build"

function Invoke-Step($exe) {
  & $exe @args
  if ($LASTEXITCODE -ne 0) { throw "Falhou: $exe" }
}

if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force "$out\res\values", "$out\gen", "$out\classes", "$out\dex" | Out-Null
Copy-Item -Recurse "$root\res\*" "$out\res"
# o endereço do app entra no APK como um recurso de texto
[IO.File]::WriteAllText("$out\res\values\config.xml",
  "<resources><string name=`"server_url`">$([Security.SecurityElement]::Escape($Url))</string></resources>")

Invoke-Step "$tools\aapt2.exe" compile --dir "$out\res" -o "$out\res.zip"
Invoke-Step "$tools\aapt2.exe" link "$out\res.zip" -I $androidJar --manifest "$root\AndroidManifest.xml" `
  --min-sdk-version 21 --target-sdk-version 34 --java "$out\gen" -o "$out\unsigned.apk"

$sources = @(Get-ChildItem -Recurse "$root\java", "$out\gen" -Filter *.java | ForEach-Object FullName)
Invoke-Step "$Java\bin\javac.exe" -nowarn -encoding utf-8 --release 8 -classpath $androidJar -d "$out\classes" @sources
$classes = @(Get-ChildItem -Recurse "$out\classes" -Filter *.class | ForEach-Object FullName)
Invoke-Step "$tools\d8.bat" --min-api 21 --lib $androidJar --output "$out\dex" @classes
Invoke-Step "$Java\bin\jar.exe" uf "$out\unsigned.apk" -C "$out\dex" classes.dex
Invoke-Step "$tools\zipalign.exe" -f 4 "$out\unsigned.apk" "$out\aligned.apk"

# chave de teste, só para instalar no próprio aparelho (não serve para loja)
$key = "$root\debug.keystore"
if (-not (Test-Path $key)) {
  Invoke-Step "$Java\bin\keytool.exe" -genkeypair -keystore $key -storepass android -keypass android `
    -alias debug -keyalg RSA -validity 10000 -dname "CN=Vortex Debug"
}
Invoke-Step "$tools\apksigner.bat" sign --ks $key --ks-pass pass:android --out "$root\vortex-tv.apk" "$out\aligned.apk"
Invoke-Step "$tools\apksigner.bat" verify "$root\vortex-tv.apk"
Write-Host "APK pronto: $root\vortex-tv.apk -> $Url"
