# Mapa do trecho Teodoro de Oliveira - Igrejinha de Macaé de Cima

Mapa de orientação do trecho de 5,7 km do Caminho da Mata Atlântica, em Nova
Friburgo. Traçado, atrativos, parceiros e sinalização do CMA ArcGIS, mais a
RJ-116 como acesso.

O botão "Minha posição" segue o GPS do aparelho e mostra em que km do traçado a
pessoa está. Tudo roda no navegador, nada é enviado para servidor.

Sem sinal: o traçado e a posição continuam funcionando. O mapa de fundo só
aparece onde já foi visto antes, porque o service worker guarda os tiles.

Para usar no celular: abrir o link, e no menu do navegador escolher "Adicionar à
tela inicial".

Gerado por `scripts/build_teodoro_map.py` no projeto `hub-mata-atlantica-corridor`.
Para atualizar: `bash scripts/publish_mapa_teodoro.sh`, depois commit e push.
