import ABCmatrix from "@/app/ABCmatrix";

function ezMagánhangzó(betű: string) {
  return "AEIOU".includes(betű);
}

function ezMássalhangzó(betű: string) {
  return "BCDFGHJKLMNPQRSTVWXYZ".includes(betű);
}

export default function HomePage() {
  const abcMatrix = new ABCmatrix();
  return (
    <div className="m-2">
      <h1 className="text-3xl">ABC mátrix</h1>
      {/* Mátrix megjelenítése: */}
      <div className="font-mono whitespace-pre-wrap">
        {abcMatrix.m.map((sor, sorIndex) => (
          <p key={sorIndex}>
            {sor.map((érték, értékIndex) => {
              let stílus = "pr-2 text-black";
              if (ezMagánhangzó(érték)) stílus += " text-red-500";
              else if (ezMássalhangzó(érték)) stílus += " text-blue-500";
              else stílus += " line-through";
              if(abcMatrix.legtöbbElőfordulásKarakter.includes(érték))
                stílus += " underline font-bold"
              return (
                <span className={stílus} key={értékIndex}>
                  {érték}
                </span>
              );
            })}
          </p>
        ))}
        <p>Legtöbb előfordulás száma: {abcMatrix.legtöbbElőfordulásDarabszáma}</p>
        <p>Legtöbb előforduláshoz tartozó karakter(ek): {abcMatrix.legtöbbElőfordulásKarakter.join(", ")}</p>
      </div>
    </div>
  );
}
