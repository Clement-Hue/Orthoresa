import { RendezVous } from 'types';
import moment from 'moment';

// eslint-disable-next-line import/prefer-default-export
export const isNewRdv = (rdv: RendezVous) => (!rdv.confirm && rdv.takeBy === 'Patient'
    && moment() < moment(rdv.end)
);
