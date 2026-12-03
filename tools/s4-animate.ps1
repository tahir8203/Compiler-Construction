# Adds click animations and slide transitions to a deck built by tools/s4-pptx.js. Needs Microsoft PowerPoint.
# Usage: powershell -File tools\s4-animate.ps1 <in.pptx> <out.pptx> [folder for slide pictures]
# A shape named  A|<step>|<effect>|<label>  is animated: the first shape of a step starts on a click, the others come with
# it, and a step written "3a" means "after the previous shape". Effects: fade, fadeq (quick fade), wipe, zoom.
param([Parameter(Mandatory = $true)][string]$In, [Parameter(Mandatory = $true)][string]$Out, [string]$Pictures)
$fx = @{ fade = 10; fadeq = 10; wipe = 22; zoom = 53 }
$pp = New-Object -ComObject PowerPoint.Application
$d = $pp.Presentations.Open($In, $false, $false, $false)
$count = 0
foreach ($sl in $d.Slides) {
  $sl.SlideShowTransition.EntryEffect = 3849          # fade smoothly
  $sl.SlideShowTransition.Duration = 0.5
  $last = ''
  foreach ($sh in @($sl.Shapes)) {
    $p = $sh.Name -split '\|'
    if ($p.Count -lt 4 -or $p[0] -ne 'A') { continue }
    $stepNo = $p[1] -replace 'a$', ''
    $trig = 2                                         # with previous
    if ($stepNo -ne $last) { $trig = 1 }              # on click
    elseif ($p[1] -match 'a$') { $trig = 3 }          # after previous
    $last = $stepNo
    $e = $sl.TimeLine.MainSequence.AddEffect($sh, $fx[$p[2]], 0, $trig)
    if ($p[2] -eq 'fadeq') { $e.Timing.Duration = 0.16 }
    elseif ($p[2] -eq 'wipe') { $e.EffectParameters.Direction = 4; $e.Timing.Duration = 0.5 }
    elseif ($p[2] -eq 'zoom') { $e.Timing.Duration = 0.4 }
    else { $e.Timing.Duration = 0.4 }
    $sh.Name = $p[3]
    $count++
  }
}
$d.SaveAs($Out, 24)
if ($Pictures) { $d.SaveAs($Pictures, 17) }
"slides=$($d.Slides.Count) effects=$count"
$d.Close()
$pp.Quit()
