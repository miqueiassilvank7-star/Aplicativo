# Último Sinal

Jogo de investigação em português do Brasil, feito com HTML, CSS e JavaScript e empacotado para Android em uma WebView. Os casos e o progresso ficam no aparelho; o jogo não precisa de internet.

## Executar no navegador

Sirva esta pasta com qualquer servidor HTTP local e abra `index.html`. Os arquivos de cada episódio ficam em `data/`.

## Compilar o APK

Requisitos: JDK 17, Gradle 8.10.2 e Android SDK Platform 35.

```sh
gradle assembleDebug
```

O APK de depuração fica em `app/build/outputs/apk/debug/app-debug.apk`. O workflow `.github/workflows/android-release.yml` compila um APK em cada push para `main` e o anexa a uma Release do GitHub.

## Adicionar um caso

Crie um arquivo JSON em `data/` com um `id`, título e resumo, vítima, senha/hint, os sete aplicativos (mensagens, fotos, ligações, notas, mapa, e-mail e banco) e as opções/respostas da acusação. Inclua o caminho do arquivo em `episodeFiles` no início de `app.js`.
