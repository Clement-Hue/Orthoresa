import React, {
    ReactNode, useContext, useState, useMemo, useCallback,
} from 'react';
import { Snackbar, SnackbarCloseReason, Alert } from '@mui/material';

const AlertSnackBarContext = React.createContext<Context | null>(null);

const AlertSnackbar: React.FC<Props> = ({
    message, severity, handleClose, duration = 3000,
}) => (
    <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open
        autoHideDuration={duration}
        onClose={handleClose}
    >
        <Alert
            aria-label={severity}
            variant="filled"
            severity={severity}
        >
            {message}
        </Alert>
    </Snackbar>
);

export function AlertSnackbarProvder({ children, duration = 3000 }:
                                         { children: ReactNode, duration?: number}) {
    const [messages, setMessages] = useState<string[]>([]);
    const [messageSeverity, setMessageSeverity] = useState<MessageSeverity>('success');

    const handleClose = (
        event: Event | React.SyntheticEvent<any, Event>,
        reason: SnackbarCloseReason,
    ) => {
        if (reason === 'clickaway') return;
        setMessages([]);
    };

    const setDefaultMessage = (svr: MessageSeverity) => {
        if (svr === 'success') return 'Modification effectuée !';
        if (svr === 'error') return 'Une erreur est survenue';
        return '';
    };

    const alertMessage: AlertMessage = useCallback((
        severity: MessageSeverity,
        msg: Message = setDefaultMessage(severity),
    ) => {
        if (typeof msg === 'string') {
            setMessages([msg]);
        } else if (typeof msg === 'object') {
            setMessages(Object.values(msg));
        }
        setMessageSeverity(severity);
    }, []);

    const value = useMemo(() => ({ alertMessage }), [alertMessage]);

    return (
        <>
            <AlertSnackBarContext.Provider value={value}>
                {children}
            </AlertSnackBarContext.Provider>
            {messages && messages.map((message) => (
                <AlertSnackbar
                    key={message}
                    handleClose={handleClose}
                    message={message}
                    severity={messageSeverity}
                    duration={duration}
                />
            ))}
        </>
    );
}

type Message = string | {[key: string]: string} | string[]

type MessageSeverity = 'success'| 'error'

interface Props {
    message?: string
    duration?: number
    severity: MessageSeverity
    handleClose: (event: Event | React.SyntheticEvent<any, Event>,
                  reason: SnackbarCloseReason) => void
}

export const useAlertSnackbar = () => useContext(AlertSnackBarContext) as Context;

type AlertMessage = (type: MessageSeverity, message?: Message) => void

interface Context {
    alertMessage: AlertMessage
}

export default AlertSnackbar;
