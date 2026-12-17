# Narração do reel dos 12 mercados. Uso: python narracao.py pt|en saida.mp3 [taxa]   (precisa de: pip install edge-tts)
#   python narracao.py pt ../../audio/narr-mercados-pt.mp3
#   python narracao.py en ../../audio/narr-mercados-en.mp3
# O nome do mercado vai escrito para a voz dizer "Ver-o-Pêso" (e fechado): em pt com acento, em en soletrado.
# Nas legendas (mercados.html) fica "Ver-o-Peso". Grava também os tempos das palavras em .json, para acertar as legendas.
import asyncio, json, sys, edge_tts
VOZ = {"pt": ("pt-BR-ThalitaMultilingualNeural",
              "Do Ver-o-Pêso, em Belém, ao Mercadão de São Paulo. Doze mercados do Brasil, cada um com o seu sabor. Quitanda Zen: o Brasil inteiro numa banca."),
       "en": ("en-US-JennyNeural",
              "From Vehr-oo-Pay-zoo in Belém, to São Paulo's Mercadão. Twelve real Brazilian markets, each with its own flavor. Quitanda: all of Brazil in one market stall.")}
async def main(lang, saida, taxa="+0%"):
    voz, txt = VOZ[lang]
    c = edge_tts.Communicate(txt, voz, rate=taxa, boundary="WordBoundary")
    pal = []
    with open(saida, "wb") as f:
        async for ch in c.stream():
            if ch["type"] == "audio": f.write(ch["data"])
            elif ch["type"] == "WordBoundary": pal.append([round(ch["offset"]/1e7, 3), round((ch["offset"]+ch["duration"])/1e7, 3), ch["text"]])
    json.dump(pal, open(saida[:-4] + ".json", "w", encoding="utf-8"), ensure_ascii=False)
    print(json.dumps(pal, ensure_ascii=False))
asyncio.run(main(*sys.argv[1:4]))
