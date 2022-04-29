import { RendezVous, Sort } from 'types';
import moment from 'moment';

// eslint-disable-next-line import/prefer-default-export
export const isNewRdv = (rdv: RendezVous) => (!rdv.confirm && rdv.takeBy === 'Patient'
    && moment() < moment(rdv.end)
);

/**
 * Transform the sort array to a query paramter which match the api.
 * The default order is 'asc'
 * @param sort
 * @return The string compatible with the api. Null if the sort array is empty
 */
export const makeSortQuery = <T extends string>(sort: Sort<T>[]) => {
    if (!sort.length) return null;
    const res = sort.map(({ by, order }) => `${by}.${order ?? 'asc'}`);
    return res.join(',');
};
