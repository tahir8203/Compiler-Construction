# Adds animations and slide transitions to a deck built by tools/s4-pptx.js. Needs Microsoft PowerPoint.
# Usage: powershell -File tools\s4-animate.ps1 <in.pptx> <out.pptx> [folder for slide pictures]
# A shape named  A|<step>|<effect>|<label>  is animated. Step 0 plays by itself when the slide opens. For every other
# step the first shape starts on a click and the others come with it; "3a" means "after the previous shape".
# Effects: fade, fadeq (quick fade), wipe (from the left), zoom (faded zoom), rise (float up).
param([Parameter(Mandatory = $true)][string]$In, [Parameter(Mandatory = $true)][string]$Out, [string]$Pictures)
$fx = @{ fade = 10; fadeq = 10; wipe = 22; zoom = 48; rise = 39 }
$dur = @{ fade = 0.4; fadeq = 0.16; wipe = 0.5; zoom = 0.45; rise = 0.5 }
$pp = New-Object -ComObject PowerPoint.Application
$d = $pp.Presentations.Open($In, $false, $false, $false)
$count = 0
foreach ($sl in $d.Slides) {
  $sl.SlideShowTransition.EntryEffect = 3849          # fade smoothly
  $sl.SlideShowTransition.Duration = 0.6
  $last = ''
  foreach ($sh in @($sl.Shapes)) {
    $p = $sh.Name -split '\|'
    if ($p.Count -lt 4 -or $p[0] -ne 'A') { continue }
    $stepNo = $p[1] -replace 'a$', ''
    $after = $p[1] -match 'a$'
    $trig = 2                                         # with previous
    if ($stepNo -eq '0') { if ($after -or $last -eq '') { $trig = 3 } }   # plays by itself
    elseif ($stepNo -ne $last) { $trig = 1 }          # on click
    elseif ($after) { $trig = 3 }                     # after previous
    $last = $stepNo
    $e = $sl.TimeLine.MainSequence.AddEffect($sh, $fx[$p[2]], 0, $trig)
    $e.Timing.Duration = $dur[$p[2]]
    if ($p[2] -eq 'wipe') { $e.EffectParameters.Direction = 4 }
    $sh.Name = $p[3]
    $count++
  }
}
$d.SaveAs($Out, 24)
if ($Pictures) { $d.SaveAs($Pictures, 17) }
"slides=$($d.Slides.Count) effects=$count"
$d.Close()
$pp.Quit()
