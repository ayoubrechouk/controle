import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ajouterDemande } from './formationSlice.js';

const formulaireInitial = {
  nomCandidat: '',
  formation: '',
  secteur: '',
  duree: '',
};

export default function AjouterDemande() {
  const dispatch = useDispatch();
  const [formulaire, setFormulaire] = useState(formulaireInitial);

  function modifierChamp(event) {
    const { name, value } = event.target;
    setFormulaire((courant) => ({ ...courant, [name]: value }));
  }

  function soumettreFormulaire(event) {
    event.preventDefault();
    dispatch(ajouterDemande({ ...formulaire, duree: Number(formulaire.duree) }));
    setFormulaire(formulaireInitial);
  }

  return (
    <form className="request-form" onSubmit={soumettreFormulaire}>
      <h3>Ajouter une demande</h3>
      <div className="form-grid">
        <div>
          <label className="field-label" htmlFor="nom-candidat">
            Nom Candidat
          </label>
          <input
            id="nom-candidat"
            name="nomCandidat"
            value={formulaire.nomCandidat}
            onChange={modifierChamp}
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor="formation">
            Formation
          </label>
          <input
            id="formation"
            name="formation"
            value={formulaire.formation}
            onChange={modifierChamp}
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor="secteur">
            Secteur
          </label>
          <input
            id="secteur"
            name="secteur"
            value={formulaire.secteur}
            onChange={modifierChamp}
            required
          />
        </div>
        <div>
          <label className="field-label" htmlFor="duree">
            Durée (mois)
          </label>
          <input
            id="duree"
            name="duree"
            type="number"
            min="1"
            step="1"
            value={formulaire.duree}
            onChange={modifierChamp}
            required
          />
        </div>
      </div>
      <button type="submit">Ajouter la demande</button>
    </form>
  );
}
