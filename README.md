# Detectives del mandarín · El laberinto zombi

Juego de navegador para practicar vocabulario y direcciones en mandarín.
Interfaz en español de México, caracteres tradicionales y pistas de audio.
Se puede jugar sin registrarse. El juego no pide datos al alumnado: no hay servidor
de juego, historial de estudiantes ni servicios de analítica en el código.

## Jugar · 開始遊戲

[Abre El laberinto zombi (v1.1.2)](https://shou5025.github.io/detectives-del-mandarin/).

Escucha las pistas, elige los utensilios y usa el mapa en los cruces. La misión termina después de ahuyentar a 21 zombis y seguir la última indicación.

## Novedades en la versión 1.1.2

- Gotas y ondas en los charcos del cruce.
- Íconos, texto y controles más grandes en pantallas pequeñas.
- Al finalizar, repaso de hasta tres respuestas equivocadas, con mandarín, traducción y audio.

## Novedades en la versión 1.1.1

Iluminación más contrastada en el andén, con haces de luz cálidos y fríos, luces de los trenes y sombras suaves.

## Novedades en la versión 1.1.0

La estación tiene más detalles y reacciones visuales distintas al equivocarse con un utensilio, en el mapa, en las escaleras o con la comida. Incluye música de fondo que baja de volumen durante las pistas.

## Publicar en GitHub Pages · 上架方式

1. 建立新的公開儲存庫，例如 `detectives-del-mandarin`。
2. 解壓縮後，把 ZIP **內的檔案和資料夾**上傳到 `main` 根目錄。請確認
   `index.html` 和隱藏檔 `.nojekyll` 都在根目錄。
3. 到 **Settings → Pages → Build and deployment**，選擇 **Deploy from a branch**。
   選 `main`、`/(root)` 並儲存。GitHub 部署完成後，該頁會顯示遊戲網址。
4. 把網址貼給學生即可。不要分享儲存庫網址代替遊戲網址。

[GitHub Pages 官方說明](https://docs.github.com/en/pages/quickstart)

## Créditos de terceros · 第三方素材

- [Three.js](https://threejs.org/), licencia [MIT](vendor/three-LICENSE.txt).
- Música original: «Subyard Spook», aportada por el autor del juego para esta edición.
- El juego usa [grabaciones de mandarín](audio-trial/) autorizadas por su autor para este juego. Los efectos actuales aportados para esta versión también se publican con autorización. Esta publicación no concede una licencia general para reutilizarlos.
- Las pistas sintéticas de las versiones anteriores se generaron con [PrimeTTS](https://huggingface.co/Luigi/PrimeTTS).
  No se incluyen el modelo ni sus pesos.
- [Créditos de los efectos grabados](audio-clear/foley-credits.txt) (CC0 1.0).
- Pronunciación de «肉»: 中華民國教育部（Ministry of Education, R.O.C.），
  [《國語辭典簡編本》](https://dict.concised.moe.edu.tw/dictView.jsp?ID=36009&la=0&powerMode=0)
  （資料版本 20260929；音檔 2014）。[CC BY-ND 3.0 TW](https://creativecommons.org/licenses/by-nd/3.0/tw/)。
  Se conserva el [archivo original](audio-clear/meat-moe-5194.wav) sin editar y las
  [condiciones de uso completas](audio-clear/moe-terms.pdf). El archivo se conserva como referencia de versiones anteriores.
- [Hello Huayu 5, vocabulario](https://quizlet.com/mx/1131727707/hello-huayu-5-l4-l5-vocabulary-pinyin-flash-cards/)
  y [frases de la lección 4](https://quizlet.com/mx/608162001/hello-huayu-5-l4-sentence-flash-cards/).
  Son enlaces de referencia; no son una copia de los materiales completos.

Las licencias de terceros se aplican a sus respectivos archivos.
