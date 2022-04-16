function mockServError(...err: {msg: string, field?: string}[]) {
    return {
        response: {
            data: { errors: err.map((e) => ({ message: e.msg, field: e.field })) },
        },
    };
}

export default mockServError;
