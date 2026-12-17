# Narração do reel dos 12 mercados (pt). Uso: python narracao.py "+0%" ../../audio/narr-mercados-pt.mp3  (precisa de: pip install edge-tts)
# "Ver-o-Pêso" com acento só aqui, para a voz dizer "pêso" (fechado); nas legendas fica "Ver-o-Peso". Grava também os tempos das palavras em .json.
import asyncio, json, sys, edge_tts
TXT = "Do Ver-o-Pêso, em Belém, ao Mercadão de São Paulo. Doze mercados do Brasil, cada um com o seu sabor. Quitanda Zen: o Brasil inteiro numa banca."
async def main(taxa, saida):
    c = edge_tts.Communicate(TXT, "pt-BR-ThalitaMultilingualNeural", rate=taxa, boundary="WordBoundary")
    pal = []
    with open(saida, "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary": pal.append([round(ch["offset"]/1e7, 3), round((ch["offset"]+ch["duration"])/1e7, 3), ch["text"]])
    json.dump(pal, open(saida[:-4] + ".json", "w", encoding="utf-8"), ensure_ascii=False)
    print(pal[-1], len(pal))
asyncio.run(main(*sys.argv[1:3]))
