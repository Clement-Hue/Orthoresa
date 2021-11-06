import 'yup';

declare module 'yup' {
    interface StringSchema {
        match(field: string, message: string): StringSchema;
    }
}
