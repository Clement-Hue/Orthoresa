import { makeSortQuery } from './other';

describe('makeSortQuery', () => {
    it('should transform sort element to the format of the api', () => {
        const res = makeSortQuery([{ by: 'firstname', order: 'asc' }, { by: 'email', order: 'desc' }]);
        expect(res).toEqual('firstname.asc,email.desc');
    });

    it('should return null if array is emtpy', () => {
        expect(makeSortQuery([])).toBeNull();
    });

    it('should be order asc by default', () => {
        const res = makeSortQuery([{ by: 'firstname' }, { by: 'email' }]);
        expect(res).toEqual('firstname.asc,email.asc');
    });
});
