Add-Type -AssemblyName System.Drawing
$root=(Resolve-Path 'docs/phase-14/verification').Path
$out=Join-Path $root 'comparisons'
New-Item -ItemType Directory -Force $out | Out-Null
foreach($size in @('1920x1080','1440x900','768x1024','390x844','375x812')){
 $group=if($size -match '^(1920|1440)'){'desktop'}elseif($size.StartsWith('768')){'tablet'}else{'mobile'}
 foreach($state in @('footer','modal')){
  $x=Join-Path $root "reference/$size-$state.png"
  $y=Join-Path $root "$group/$size-$state.png"
  if(!(Test-Path $x) -or !(Test-Path $y)){continue}
  $a=[Drawing.Image]::FromFile($x)
  $b=[Drawing.Image]::FromFile($y)
  $c=[Drawing.Bitmap]::new($a.Width+$b.Width,[Math]::Max($a.Height,$b.Height))
  $g=[Drawing.Graphics]::FromImage($c)
  try{
   $g.DrawImageUnscaled($a,0,0)
   $g.DrawImageUnscaled($b,$a.Width,0)
   $c.Save((Join-Path $out "$size-$state.png"),[Drawing.Imaging.ImageFormat]::Png)
  }finally{$g.Dispose();$c.Dispose();$a.Dispose();$b.Dispose()}
 }
}
