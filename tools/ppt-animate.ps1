# Adds animations and slide transitions to a deck built by tools/s5-pptx.js (or s4-pptx.js). Needs Microsoft PowerPoint.
# Usage: powershell -File tools\ppt-animate.ps1 <in.pptx> <out.pptx> [folder for slide pictures]
# A shape named  A|<step>|<effect>|<label>[|<exit step>]  is animated.
#  - Step 0 plays by itself when the slide opens; every other step starts on a click.
#  - The other shapes of a step come with the first one; "3a" means "after the previous shape".
#  - The optional exit step makes the shape fade away again on that step (used for the moving ring).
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
  $items = @(); $seq = 0
  foreach ($sh in @($sl.Shapes)) {
    $p = $sh.Name -split '\|'
    if ($p.Count -lt 4 -or $p[0] -ne 'A') { continue }
    $seq++
    $items += [pscustomobject]@{ step = [int]($p[1] -replace 'a$', ''); after = ($p[1] -match 'a$'); fx = $p[2]; shape = $sh; exit = $false; seq = $seq; label = $p[3] }
    if ($p.Count -ge 5 -and $p[4] -ne '') {
      $items += [pscustomobject]@{ step = [int]$p[4]; after = $false; fx = 'fadeq'; shape = $sh; exit = $true; seq = $seq; label = $p[3] }
    }
  }
  $items = $items | Sort-Object @{ e = { $_.step } }, @{ e = { $_.seq } }
  $last = -1; $first = $true
  foreach ($it in $items) {
    if ($it.step -eq 0) { if ($first -or $it.after) { $trig = 3 } else { $trig = 2 } }
    elseif ($it.step -ne $last) { $trig = 1 }
    elseif ($it.after) { $trig = 3 }
    else { $trig = 2 }
    $first = $false; $last = $it.step
    $e = $sl.TimeLine.MainSequence.AddEffect($it.shape, $fx[$it.fx], 0, $trig)
    if ($it.exit) { $e.Exit = -1; $e.Timing.Duration = 0.25 }
    else {
      $e.Timing.Duration = $dur[$it.fx]
      if ($it.fx -eq 'wipe') { $e.EffectParameters.Direction = 4 }
    }
    $count++
  }
  foreach ($it in $items) { $it.shape.Name = $it.label }
}
$d.SaveAs($Out, 24)
if ($Pictures) { $d.SaveAs($Pictures, 17) }
"slides=$($d.Slides.Count) effects=$count"
$d.Close()
$pp.Quit()
