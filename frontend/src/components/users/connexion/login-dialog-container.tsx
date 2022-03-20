import React, { useState } from 'react';
import { ResetPasswordDialog, LoginDialog } from './login';

export enum LoginDialogType {
    LOGIN,
    RESET_PASSWORD
}

const LoginDialogContainer: React.FC<Props> = ({ hiddenTab, handleClose }) => {
    const [dialog, setDialog] = useState(LoginDialogType.LOGIN);
    switch (dialog) {
    case LoginDialogType.RESET_PASSWORD:
        return (
            <ResetPasswordDialog
                hiddenTab={hiddenTab}
                handleClose={handleClose}
            />
        );
    default:
        return (
            <LoginDialog
                changeDialog={(d) => setDialog(d)}
            />
        );
    }
};

interface Props {
    hiddenTab: () => void,
    handleClose: () => void,
}

export default LoginDialogContainer;
