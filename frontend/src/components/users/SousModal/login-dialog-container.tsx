import React, { useState } from 'react';
import { ResetPasswordDialog, LoginDialog } from './login';

export enum LoginDialogType {
    LOGIN,
    RESET_PASSWORD
}

const LoginDialogContainer: React.FC<Props> = ({ hiddenTab, handleClose }) => {
    const [dialog, setDialog] = useState(LoginDialogType.LOGIN);
    return (
        <>
            {{
                [LoginDialogType.LOGIN]: <LoginDialog
                    changeDialog={(d) => setDialog(d)}
                />,
                [LoginDialogType.RESET_PASSWORD]: <ResetPasswordDialog
                    hiddenTab={hiddenTab}
                    handleClose={handleClose}
                />,
            }[dialog] }
        </>
    );
};

interface Props {
    hiddenTab: () => void,
    handleClose: () => void,
}

export default LoginDialogContainer;
