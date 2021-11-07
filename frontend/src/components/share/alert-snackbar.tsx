import React, { ReactNode, useContext, useState } from 'react';
import { Snackbar } from '@material-ui/core';
import Alert from '@material-ui/lab/Alert';

const AlertSnackBarContext = React.createContext<Context | null>(null);

const AlertSnackbar: React.FC<Props> = ({
    message, severity, handleClose, duration = 3000,
}) => (
    <>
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
                onClose={handleClose}
            >
                {message}
            </Alert>
        </Snackbar>
    </>
);

export const AlertSnackbarProvder = ({ children, duration = 3000 }:
                                         { children: ReactNode, duration?: number}) => {
    const [messages, setMessages] = useState<string[]>([]);
    const [messageSeverity, setMessageSeverity] = useState<MessageSeverity>('success');

    const handleClose = (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => {
        if (reason === 'clickaway') return;
        setMessages([]);
    };

    const setDefaultMessage = (svr: MessageSeverity) => {
        if (svr === 'success') return 'Modification effectuée !';
        if (svr === 'error') return 'Une erreur est survenue';
        return '';
    };

    const alertMessage: AlertMessage = (severity: MessageSeverity,
        msg: Message = setDefaultMessage(severity)) => {
        if (typeof msg === 'string') {
            setMessages([msg]);
        } else if (typeof msg === 'object') {
            setMessages(Object.values(msg));
        }
        setMessageSeverity(severity);
    };

    return (
        <>
            <AlertSnackBarContext.Provider value={{ alertMessage }}>
                {children}
            </AlertSnackBarContext.Provider>
            {messages.length && messages.map((message) => (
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
};

type Message = string | {[key: string]: string} | string[]

type MessageSeverity = 'success'| 'error'

interface Props {
    message?: string
    duration?: number
    severity: MessageSeverity
    handleClose: (event: React.SyntheticEvent<any, Event>, reason?: 'timeout' | 'clickaway') => void
}

export const useAlertSnackbar = (): Context => useContext(AlertSnackBarContext) as Context;

type AlertMessage = (type: MessageSeverity, message?: Message) => void

interface Context {
    alertMessage: AlertMessage
}

export default AlertSnackbar;
