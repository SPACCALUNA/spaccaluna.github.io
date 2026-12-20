#!/usr/bin/env python3
"""SPACCALUNA Software - scarica ogni giorno il map.sql dei server Travian
elencati in travian/dati/server.json e lo salva in forma ridotta per la
ricerca inattivi dell'app.

File creati per ogni server (es. travian/dati/finals/):
  ultimo.json        tutti i villaggi dell'ultimo map.sql (con i nomi)
  giorni/AAAA-MM-GG.json   solo id villaggio, id giocatore e abitanti
  indice.json        elenco dei giorni salvati
"""
import datetime
import hashlib
import json
import os
import sys
import urllib.request

QUI = os.path.dirname(os.path.abspath(__file__))
DATI = os.path.join(QUI, '..', 'travian', 'dati')
GIORNI_DA_TENERE = 14


def leggi_mapsql(testo):
    """Legge le righe INSERT INTO `x_world` VALUES (...) del map.sql."""
    chiave = 'INSERT INTO `x_world` VALUES'
    villaggi = []
    i = testo.find(chiave)
    n = len(testo)
    while i >= 0:
        i = testo.find('(', i + len(chiave))
        if i < 0:
            break
        while True:
            campi, cur, q = [], [], None
            i += 1
            while i < n:
                c = testo[i]
                if q:
                    if c == '\\' and i + 1 < n:
                        cur.append(testo[i + 1]); i += 2; continue
                    if c == q:
                        if i + 1 < n and testo[i + 1] == q:
                            cur.append(q); i += 2; continue
                        q = None; i += 1; continue
                    cur.append(c); i += 1; continue
                if c in ("'", '"'):
                    q = c; i += 1; continue
                if c == ',':
                    campi.append(''.join(cur).strip()); cur = []; i += 1; continue
                if c == ')':
                    campi.append(''.join(cur).strip()); i += 1; break
                cur.append(c); i += 1
            if len(campi) >= 11:
                try:
                    villaggi.append([
                        int(campi[1]), int(campi[2]), int(campi[3]), int(campi[4]),
                        campi[5], int(campi[6]), campi[7], int(campi[8] or 0), campi[9],
                        int(campi[10]), 1 if (len(campi) > 12 and campi[12].upper() == 'TRUE') else 0,
                    ])
                except ValueError:
                    pass
            j = i
            while j < n and testo[j].isspace():
                j += 1
            if j < n and testo[j] == ',':
                j += 1
                while j < n and testo[j].isspace():
                    j += 1
                if j < n and testo[j] == '(':
                    i = j
                    continue
            break
        i = testo.find(chiave, i)
    return villaggi


def scarica(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (SPACCALUNA Software; map.sql giornaliero)'})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read().decode('utf-8', errors='replace')


def scrivi(percorso, dati):
    os.makedirs(os.path.dirname(percorso), exist_ok=True)
    with open(percorso, 'w', encoding='utf-8') as f:
        json.dump(dati, f, ensure_ascii=False, separators=(',', ':'))


def aggiorna(server):
    sid, host = server['id'], server['host'].replace('https://', '').replace('http://', '').strip('/')
    # un mondo nuovo si aggiunge prima che parta: fino all'apertura il map.sql è quello del giro vecchio
    inizio = server.get('inizio')
    if inizio:
        partenza = datetime.datetime.fromisoformat(inizio.replace('Z', '+00:00'))
        if datetime.datetime.now(datetime.timezone.utc) < partenza:
            print(f'{sid}: il mondo parte il {inizio}, aspetto')
            return
    url = os.environ.get('MAPSQL_URL_' + sid.upper()) or 'https://' + host + '/map.sql'
    cartella = os.path.join(DATI, sid)
    p_indice = os.path.join(cartella, 'indice.json')
    indice = {'server': host, 'dates': [], 'hash': ''}
    if os.path.exists(p_indice):
        with open(p_indice, encoding='utf-8') as f:
            indice.update(json.load(f))

    testo = scarica(url)
    impronta = hashlib.sha256(testo.encode('utf-8')).hexdigest()
    if impronta == indice.get('hash'):
        print(f'{sid}: il map.sql non è cambiato, niente da fare')
        return
    villaggi = leggi_mapsql(testo)
    if not villaggi:
        print(f'{sid}: il file scaricato non sembra un map.sql, lo ignoro')
        return

    oggi = datetime.datetime.now(datetime.timezone.utc).date().isoformat()
    scrivi(os.path.join(cartella, 'ultimo.json'), {'date': oggi, 'v': villaggi})
    compatto = []
    for v in villaggi:
        compatto += [v[3], v[5], v[9]]  # id villaggio, id giocatore, abitanti
    scrivi(os.path.join(cartella, 'giorni', oggi + '.json'), {'date': oggi, 'd': compatto})

    date = sorted(set(indice.get('dates', []) + [oggi]))
    if inizio:  # i giorni del giro precedente non servono
        primo = inizio[:10]
        for vecchia in [d for d in date if d < primo]:
            try:
                os.remove(os.path.join(cartella, 'giorni', vecchia + '.json'))
            except FileNotFoundError:
                pass
        date = [d for d in date if d >= primo]
    for vecchia in date[:-GIORNI_DA_TENERE]:
        try:
            os.remove(os.path.join(cartella, 'giorni', vecchia + '.json'))
        except FileNotFoundError:
            pass
    indice.update({'server': host, 'dates': date[-GIORNI_DA_TENERE:], 'hash': impronta, 'aggiornato': oggi})
    scrivi(p_indice, indice)
    print(f'{sid}: salvati {len(villaggi)} villaggi del {oggi}')


def main():
    with open(os.path.join(DATI, 'server.json'), encoding='utf-8') as f:
        elenco = json.load(f)['servers']
    errori = 0
    for s in elenco:
        try:
            aggiorna(s)
        except Exception as e:  # un server che non risponde non blocca gli altri
            errori += 1
            print(f"{s.get('id')}: errore {e}", file=sys.stderr)
    sys.exit(1 if errori == len(elenco) else 0)


if __name__ == '__main__':
    main()
