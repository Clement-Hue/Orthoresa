import { QueryClientConfig, useQuery } from 'react-query';
import * as api from 'api';

const queryClientConfig: QueryClientConfig = {
    defaultOptions: {
        queries: { refetchOnWindowFocus: false },
    },
};

export const useSettings = () => useQuery('settings', api.getDoctorSetting, {
    staleTime: Infinity,
    cacheTime: Infinity,
});

export default queryClientConfig;
