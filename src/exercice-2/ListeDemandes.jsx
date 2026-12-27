import { useDispatch, useSelector } from 'react-redux';
import {
  accepterDemande,
  refuserDemande,
  supprimerDemande,
} from './formationSlice.js';

const classeParStatut = {
  'En attente': 'pending',
  Acceptée: 'accepted',
  Refusée: 'refused',
};

export default function ListeDemandes() {
  const demandes = useSelector((state) => state.formations);
  const dispatch = useDispatch();

  return (
    <div className="table-wrapper">
      <table>
        <caption>Demandes de formation des candidats</caption>
        <thead>
          <tr>
            <th scope="col">Candidat</th>
            <th scope="col">Formation</th>
            <th scope="col">Secteur</th>
            <th scope="col">Durée</th>
            <th scope="col">Statut</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {demandes.map((demande) => (
            <tr key={demande.id}>
              <td>{demande.nomCandidat}</td>
              <td>{demande.formation}</td>
              <td>{demande.secteur}</td>
              <td>{demande.duree} mois</td>
              <td>
                <span className={`status status-${classeParStatut[demande.statut]}`}>
                  {demande.statut}
                </span>
              </td>
              <td>
                <div className="actions">
                  <button
                    type="button"
                    className="button-small"
                    aria-label={`Accepter la demande de ${demande.nomCandidat}`}
                    onClick={() => dispatch(accepterDemande(demande.id))}
                  >
                    Accepter
                  </button>
                  <button
                    type="button"
                    className="button-small button-secondary"
                    aria-label={`Refuser la demande de ${demande.nomCandidat}`}
                    onClick={() => dispatch(refuserDemande(demande.id))}
                  >
                    Refuser
                  </button>
                  {demande.statut === 'En attente' && (
                    <button
                      type="button"
                      className="button-small button-danger"
                      aria-label={`Supprimer la demande de ${demande.nomCandidat}`}
                      onClick={() => dispatch(supprimerDemande(demande.id))}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
          {demandes.length === 0 && (
            <tr>
              <td colSpan="6">Aucune demande de formation.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
