$ErrorActionPreference = 'Stop'
$projectRoot = 'C:\Users\bdcru\OneDrive\Documents\Desarrollos\Estudios\PlayLearnGO'
$appPath = Join-Path $projectRoot 'src\core\app.js'
$modulePath = Join-Path $projectRoot 'src\features\quiz-renderer.js'

$text = [IO.File]::ReadAllText($appPath)
$startMarker = '      renderQuestion() {'
$endMarker = '      checkCloze() {'
$start = $text.IndexOf($startMarker)
$end = $text.IndexOf($endMarker, $start)

if ($start -lt 0 -or $end -lt 0) {
  throw 'No se encontraron los límites de renderQuestion.'
}

$openBrace = $text.IndexOf('{', $start)
$body = $text.Substring($openBrace + 1, $end - $openBrace - 1).TrimEnd()
$body = $body.Replace('this.', 'app.')

$newLine = [Environment]::NewLine
$module = '/* Construye el DOM de cada tipo de pregunta sin contener reglas de sesión. */' + $newLine +
  'window.PlayLearnGoQuizRenderer = {' + $newLine +
  '  render(app) {' + $newLine +
  $body + $newLine +
  '  }' + $newLine +
  '};' + $newLine

[IO.File]::WriteAllText($modulePath, $module, [Text.UTF8Encoding]::new($false))

$delegate = '      // Renderizado visual delegado al módulo QuizRenderer.' + $newLine +
  '      renderQuestion() {' + $newLine +
  '        window.PlayLearnGoQuizRenderer.render(this);' + $newLine +
  '      },' + $newLine + $newLine

$text = $text.Substring(0, $start) + $delegate + $text.Substring($end)
[IO.File]::WriteAllText($appPath, $text, [Text.UTF8Encoding]::new($false))
