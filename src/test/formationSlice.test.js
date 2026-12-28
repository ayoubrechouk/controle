import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import formationReducer, {
  accepterDemande,
  ajouterDemande,
  refuserDemande,
  supprimerDemande,
} from './formationSlice.js';

describe('formationSlice', () => {
  it('ajoute une demande avec le statut En attente', () => {
    const state = formationReducer(
      [],
      ajouterDemande({
        nomCandidat: 'Salma Idrissi',
        formation: 'Comptabilité',
        secteur: 'Gestion et commerce',
        duree: 6,
      }),
    );

    assert.equal(state.length, 1);
    assert.deepEqual(
      {
        nomCandidat: state[0].nomCandidat,
        duree: state[0].duree,
        statut: state[0].statut,
      },
      {
        nomCandidat: 'Salma Idrissi',
        duree: 6,
        statut: 'En attente',
      },
    );
    assert.equal(typeof state[0].id, 'number');
  });

  it('modifie le statut et empêche la suppression des demandes traitées', () => {
    const initialState = [
      { id: 1, nomCandidat: 'Amine', statut: 'En attente' },
      { id: 2, nomCandidat: 'Nadia', statut: 'Acceptée' },
      { id: 3, nomCandidat: 'Salma', statut: 'En attente' },
    ];

    const acceptedState = formationReducer(initialState, accepterDemande(1));
    const refusedState = formationReducer(acceptedState, refuserDemande(2));
    const afterDelete = formationReducer(refusedState, supprimerDemande(3));
    const unchanged = formationReducer(afterDelete, supprimerDemande(2));

    assert.deepEqual(refusedState.map(({ statut }) => statut), [
      'Acceptée',
      'Refusée',
      'En attente',
    ]);
    assert.deepEqual(afterDelete.map(({ id }) => id), [1, 2]);
    assert.deepEqual(unchanged, afterDelete);
  });
});
