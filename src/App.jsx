import ProgrammeCan from './exercice-1/ProgrammeCan.jsx';
import AjouterDemande from './exercice-2/AjouterDemande.jsx';
import ListeDemandes from './exercice-2/ListeDemandes.jsx';

export default function App() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">Exercices EFM · OFPPT</p>
        <h1>Applications React</h1>
        <p>Deux exercices pratiques autour de React et Redux Toolkit.</p>
      </header>

      <section className="exercise-section" aria-labelledby="exercise-one-title">
        <p className="eyebrow">Exercice 1</p>
        <h2 id="exercise-one-title">Programme CAN Maroc 2025</h2>
        <ProgrammeCan />
      </section>

      <section className="exercise-section" aria-labelledby="exercise-two-title">
        <p className="eyebrow">Exercice 2</p>
        <h2 id="exercise-two-title">Gestion des demandes de formation</h2>
        <AjouterDemande />
        <ListeDemandes />
      </section>
    </main>
  );
}
