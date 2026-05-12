import { assert } from "console";

export default class ABCmatrix {
  #m: string[][] = []; // mátrix = olyan tömb, amely string típusú tömböket tárol

  get m(): string[][] {
    return this.#m;
  }

  get #karakterStat(): Map<string, number> {
    // szótár
    const stat = new Map<string, number>();
    for (const sor of this.#m) {
      for (const érték of sor) {
        const szám: number = stat.get(érték) || 0;
        stat.set(érték, szám + 1);
      }
    }
    // return new Map([...stat.entries()].sort((a, b) => b[1] - a[1]));
    return stat;
  }

  get legtöbbElőfordulásDarabszáma(): number {
    return Math.max(...this.#karakterStat.values());
  }

  get legtöbbElőfordulásKarakter(): string[] {
    const maxDb: number = this.legtöbbElőfordulásDarabszáma;
    return [
      ...this.#karakterStat
        .entries()
        .filter((value) => value[1] == maxDb)
        .map((value) => value[0]),
    ];
  }

  constructor() {
    // sorok száma véletlenszerűen 5 és 15 között
    const sorokSzáma: number = Math.floor(Math.random() * 11) + 5;
    assert(sorokSzáma >= 5 && sorokSzáma <= 15);

    // oszlopok száma véletlenszerűen 10 és 20 között
    const oszlopokSzáma: number = Math.floor(Math.random() * 11) + 10;
    assert(oszlopokSzáma >= 10 && oszlopokSzáma <= 20);

    for (let sorIndex = 0; sorIndex < sorokSzáma; sorIndex++) {
      // sorokat előállító "külső" ciklus
      const aktSor: string[] = [];
      for (let oszlopIndex = 0; oszlopIndex < oszlopokSzáma; oszlopIndex++) {
        // aktuális sorban álló értékek előállítása:
        aktSor.push(String.fromCharCode(65 + Math.floor(Math.random() * 26)));
      }
      this.#m.push(aktSor);
    }
  }
}
