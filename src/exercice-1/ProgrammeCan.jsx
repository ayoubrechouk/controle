import { useEffect, useMemo, useState } from 'react';

export default function ProgrammeCan() {
  const [matches, setMatches] = useState([]);
  const [search, setSearch] = useState('');
  const [isFallback, setIsFallback] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function chargerProgramme() {
      try {
        const response = await fetch('https://api.can2025.ma/programme', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`);
        }

        const programme = await response.json();
        if (!Array.isArray(programme)) {
          throw new Error('Le format du programme reçu est invalide.');
        }

        setMatches(programme);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error('Impossible de charger le programme CAN.', error);
        setMatches([
          {
            id: 1,
            equipe1: 'Maroc',
            equipe2: 'Comores',
            date: '2025-12-21',
            heure: '20:00',
            stade: 'Prince Moulay Abdellah',
            ville: 'Rabat',
          },
          {
            id: 2,
            equipe1: 'Égypte',
            equipe2: 'Maroc',
            date: '2025-12-26',
            heure: '18:00',
            stade: 'Grand Stade de Tanger',
            ville: 'Tanger',
          },
          {
            id: 3,
            equipe1: 'Sénégal',
            equipe2: 'Côte d’Ivoire',
            date: '2025-12-24',
            heure: '21:00',
            stade: 'Stade Mohammed V',
            ville: 'Casablanca',
          },
          {
            id: 4,
            equipe1: 'Algérie',
            equipe2: 'Tunisie',
            date: '2025-12-27',
            heure: '20:00',
            stade: 'Stade de Marrakech',
            ville: 'Marrakech',
          },
        ]);
        setIsFallback(true);
      }
    }

    chargerProgramme();
    return () => controller.abort();
  }, []);

  const filteredMatches = useMemo(() => {
    const terme = search.trim().toLocaleLowerCase('fr');
    if (!terme) {
      return matches;
    }

    return matches.filter(
      (match) =>
        match.equipe1?.toLocaleLowerCase('fr').includes(terme) ||
        match.equipe2?.toLocaleLowerCase('fr').includes(terme),
    );
  }, [matches, search]);

  return (
    <div className="programme">
      <h3>Programme des matchs – CAN Maroc 2025</h3>
      <label className="field-label" htmlFor="recherche-equipe">
        Rechercher le programme d&apos;une équipe (ex : Maroc)
      </label>
      <input
        id="recherche-equipe"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Rechercher le programme d'une équipe (ex : Maroc)"
      />
      {isFallback && (
        <p className="notice" role="status">
          Le programme en ligne est indisponible. Les matchs de démonstration sont affichés.
        </p>
      )}
      {filteredMatches.length === 0 ? (
        <p role="status">Aucun match ne correspond à cette équipe.</p>
      ) : (
        <div className="match-list">
          {filteredMatches.map((match) => (
            <article className="match-card" key={match.id}>
              <p>
                <strong>
                  {match.equipe1} vs {match.equipe2}
                </strong>
              </p>
              <p>
                {match.date} à {match.heure}
              </p>
              <p>
                {match.stade} – {match.ville}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
