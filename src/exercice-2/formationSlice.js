import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  {
    id: 1,
    nomCandidat: 'Mohamed El Amrani',
    formation: 'Développement Web',
    secteur: 'Digital & Intelligence Artificielle',
    duree: 12,
    statut: 'En attente',
  },
  {
    id: 2,
    nomCandidat: 'Fatima Zahra',
    formation: 'Gestion des entreprises',
    secteur: 'Gestion et commerce',
    duree: 10,
    statut: 'Acceptée',
  },
  {
    id: 3,
    nomCandidat: 'Youssef Ait Ali',
    formation: 'Électricité bâtiment',
    secteur: 'BTP',
    duree: 8,
    statut: 'Refusée',
  },
];

const formationSlice = createSlice({
  name: 'formations',
  initialState,
  reducers: {
    ajouterDemande: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(demande) {
        return {
          payload: {
            ...demande,
            id: Date.now(),
            statut: 'En attente',
          },
        };
      },
    },
    accepterDemande(state, action) {
      const demande = state.find((item) => item.id === action.payload);
      if (demande) {
        demande.statut = 'Acceptée';
      }
    },
    refuserDemande(state, action) {
      const demande = state.find((item) => item.id === action.payload);
      if (demande) {
        demande.statut = 'Refusée';
      }
    },
    supprimerDemande(state, action) {
      const index = state.findIndex(
        (item) => item.id === action.payload && item.statut === 'En attente',
      );
      if (index !== -1) {
        state.splice(index, 1);
      }
    },
  },
});

export const {
  ajouterDemande,
  accepterDemande,
  refuserDemande,
  supprimerDemande,
} = formationSlice.actions;
export default formationSlice.reducer;
