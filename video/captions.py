import re

WEAK = {"de","en","un","una","la","el","los","las","y","a","que","con","del","para","al","se","le","no","tu","es","o","si","ese","hay"}

def chunks_for(words):
    """Bloques de subtítulo: frases cortadas en trozos equilibrados de <=4 palabras,
    sin terminar un bloque en palabra débil (de, la, en...)."""
    groups, cur = [], []
    for i, x in enumerate(words):
        cur.append(i)
        if re.search(r"[,.:;…?!]»?$", x): groups.append(cur); cur = []
    if cur: groups.append(cur)
    # une frases muy cortas a la siguiente (p. ej. «La A:»)
    merged = []
    for g in groups:
        if merged and len(merged[-1]) + len(g) <= 4 and len(merged[-1]) <= 2: merged[-1] = merged[-1] + g
        else: merged.append(g)
    out = []
    for g in merged:
        n = len(g); k = -(-n // 4)
        if k == 1: out.append(g); continue
        size = -(-n // k); parts = [g[j:j + size] for j in range(0, n, size)]
        for j in range(len(parts) - 1):
            while len(parts[j]) > 1 and words[parts[j][-1]].lower().strip("«¿") in WEAK:
                parts[j + 1] = [parts[j].pop()] + parts[j + 1]
        parts = [p for p in parts if p]
        j = 0
        while j < len(parts) - 1:
            if len(parts[j]) == 1 and len(words[parts[j][0]]) <= 5:
                parts[j + 1] = parts[j] + parts[j + 1]; parts.pop(j)
            else: j += 1
        out += parts
    return out

